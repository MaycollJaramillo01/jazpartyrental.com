"""Recortes de inflables y paneles enderezados a partir de las fotos originales.
Uso: python scripts/cutouts.py <carpeta de fotos> <src/assets>   (requiere Pillow y numpy)"""
import sys,pathlib,json
import numpy as np
from PIL import Image,ImageOps,ImageDraw,ImageFilter
SRC,OUT=map(pathlib.Path,sys.argv[1:3]); only=sys.argv[3:]
def load(n): return ImageOps.exif_transpose(Image.open(next(SRC.glob(f'*{n}.*')))).convert('RGB')
def spline(P,n=14):
    P=np.array(P,float); N=len(P); out=[]
    for i in range(N):
        a,b,c,d=P[i-1],P[i],P[(i+1)%N],P[(i+2)%N]
        # esquina marcada: tramo recto para no redondear puntas
        t=np.linspace(0,1,n,endpoint=False)[:,None]; out.append(b+(c-b)*t if SHARP else .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t**2+(-a+3*b-3*c+d)*t**3))
    return np.vstack(out)
SHARP=False
def resample(P,step):
    Q=np.vstack([P,P[:1]]); L=np.r_[0,np.cumsum(np.hypot(*np.diff(Q,axis=0).T))]; s=np.arange(0,L[-1],step)
    return np.c_[np.interp(s,L,Q[:,0]),np.interp(s,L,Q[:,1])]
def snap(img,P,R,rig):
    a=np.asarray(img.filter(ImageFilter.GaussianBlur(max(1,R/8))),float); H,W=a.shape[:2]
    t=np.roll(P,-2,0)-np.roll(P,2,0); t/=np.hypot(*t.T)[:,None]+1e-9; n=np.c_[t[:,1],-t[:,0]]
    off=np.arange(-R,R+1); g=np.zeros((len(P),len(off)))
    def at(q): x=np.clip(q[...,0].round().astype(int),0,W-1); y=np.clip(q[...,1].round().astype(int),0,H-1); return a[y,x]
    w=max(2,R/7)
    for j,o in enumerate(off): g[:,j]=np.linalg.norm(at(P+n*(o+w))-at(P+n*(o-w)),axis=1)*np.exp(-(o/(R*.75))**2)
    # camino óptimo (programación dinámica): borde fuerte y continuo
    C=-g/ (g.max()+1e-9)*4; D=C[0].copy(); B=[]
    for i in range(1,len(P)):
        c=np.stack([np.r_[np.full(k,9e9),D[:len(D)-k]] if k>=0 else np.r_[D[-k:],np.full(-k,9e9)] for k in range(-3,4)]); c+=np.abs(np.arange(-3,4))[:,None]*rig
        m=c.argmin(0); B.append(m-3); D=c.min(0)+C[i]
    j=int(D.argmin()); J=[j]
    for b in B[::-1]: j=int(np.clip(j-b[j],0,len(off)-1)); J.append(j)
    o=off[np.array(J[::-1])].astype(float); k=np.ones(5)/5; o=np.convolve(np.r_[o[-2:],o,o[:2]],k,'valid')
    edge=(P[:,0]<3)|(P[:,0]>W-4)|(P[:,1]<3)|(P[:,1]>H-4); o[edge]=0
    return P+n*o[:,None]
def cut(n,pts,k,oy,R,inset,rig=.05,clean=0):
    im=load(n); P=np.array(pts,float)/k+[0,oy]; P=resample(spline(P),max(2,im.width/700)); P=snap(im,P,R,rig)
    ss=2; m=Image.new('L',(im.width*ss,im.height*ss),0); ImageDraw.Draw(m).polygon([tuple(p*ss) for p in P],fill=255); m=m.resize(im.size,Image.LANCZOS)
    if clean:  # cerca del borde, lo poco saturado (ramas, nubes, cemento) no es vinilo
        a=np.asarray(im.filter(ImageFilter.GaussianBlur(.8)),int); ch=a.max(2)-a.min(2); hard=m.point(lambda v:255*(v>127)); core=np.asarray(hard.filter(ImageFilter.MinFilter(clean*2+1)))>0
        keep=np.where(core|(ch>46),np.asarray(hard),0).astype('uint8'); m=Image.fromarray(keep).filter(ImageFilter.MedianFilter(13))
    f=inset*2+1; m=m.filter(ImageFilter.MinFilter(f)).filter(ImageFilter.GaussianBlur(max(.6,inset*.5)))
    im.putalpha(m); return im
def coeffs(dst,src):
    A=[];b=[]
    for (x,y),(u,v) in zip(dst,src): A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]]; b+=[u,v]
    return np.linalg.solve(np.array(A,float),np.array(b,float))
PAN={'emoji':('7171866',[(145,381),(599,404),(592,571),(142,558)]),'birthday':('7312776',[(349,317),(935,311),(927,562),(341,546)]),
 'princess':('7312468',[(167,348),(538,354),(532,494),(161,489)]),'airbrush':('7312561',[(230,455),(808,492),(796,702),(221,691)]),
 'farm':('7312897',[(207,542),(673,506),(671,731),(204,727)]),'dinos':('7312930',[(297,580),(802,610),(794,826),(287,828)]),
 'sports':('7312707',[(158,375),(439,322),(445,506),(163,507)]),'feliz':('7171667',[(197,277),(626,367),(608,534),(186,496)]),
 'cupcake':('7312944',[(289,520),(783,561),(775,748),(284,761)])}
W,H=720,300
def panel(k):
    n,q=PAN[k]; return load(n).transform((W,H),Image.PERSPECTIVE,coeffs([(0,0),(W,0),(W,H),(0,H)],q),Image.BICUBIC)
def warp(p,q,size):
    ss=2; big=(size[0]*ss,size[1]*ss); q=[(x*ss,y*ss) for x,y in q]; r=p.convert('RGBA').transform(big,Image.PERSPECTIVE,coeffs(q,[(0,0),(W,0),(W,H),(0,H)]),Image.BICUBIC)
    m=Image.new('L',big,0); ImageDraw.Draw(m).polygon(q,fill=255); r.putalpha(m); return r.resize(size,Image.LANCZOS)
CASTLE=[(233,68),(247,97),(262,128),(281,168),(296,205),(315,238),(331,264),(347,297),(359,325),(361,350),(359,382),(347,411),(331,432),(350,421),(400,393),(460,376),(520,370),(585,371),(650,382),(710,398),(765,425),(793,444),(791,432),(815,385),(850,315),(887,253),(925,325),(965,395),(992,440),(995,465),(985,490),(970,503),(968,560),(971,700),(974,850),(976,985),(1010,992),(1022,1000),(1024,1060),(1025,1150),(990,1158),(912,1163),(969,1203),(964,1255),(953,1310),(946,1344),(870,1370),(760,1410),(640,1438),(620,1436),(590,1400),(540,1330),(500,1265),(490,1247),(400,1265),(300,1295),(200,1322),(100,1345),(68,1352),(55,1310),(35,1230),(22,1130),(14,1040),(18,985),(36,950),(42,930),(48,840),(55,700),(60,600),(59,555),(40,545),(37,515),(50,470),(75,430),(103,404),(104,394),(80,368),(76,340),(74,325),(85,290),(127,238),(171,168),(209,107)]
COMBO=[(418,31),(440,75),(465,120),(495,170),(512,205),(518,235),(516,262),(505,272),(515,282),(532,312),(560,320),(588,327),(600,305),(625,288),(660,279),(690,280),(716,290),(725,275),(745,235),(771,184),(795,235),(815,275),(830,310),(834,335),(825,348),(817,352),(817,380),(815,412),(830,420),(850,440),(865,480),(878,530),(890,590),(893,625),(905,645),(925,662),(960,675),(1010,685),(1060,697),(1085,712),(1100,735),(1108,757),(1125,754),(1180,762),(1250,770),(1330,778),(1400,780),(1470,785),(1530,795),(1575,818),(1597,845),(1599,870),(1599,1040),(1590,1060),(1560,1073),(1500,1077),(1430,1070),(1330,1045),(1200,1015),(1080,985),(980,968),(910,958),(880,953),(868,935),(867,888),(800,875),(700,850),(620,825),(560,803),(500,827),(415,858),(380,850),(320,830),(282,808),(200,845),(130,870),(95,879),(60,868),(1,838),(1,748),(15,742),(50,732),(81,723),(81,663),(103,660),(103,560),(100,430),(97,333),(75,312),(74,295),(95,250),(125,205),(150,163),(175,205),(187,230),(215,235),(222,222),(213,200),(215,185),(225,180),(224,160),(240,151),(262,153),(285,160),(292,175),(310,168),(332,175),(345,165),(380,105),(400,65)]
def save(im,name,box=None,maxw=None):
    if box: im=im.crop(box)
    if maxw and im.width>maxw: im=im.resize((maxw,round(im.height*maxw/im.width)),Image.LANCZOS)
    im.save(OUT/'cutouts'/name,optimize=True); print(name,im.size)
if __name__=='__main__':
    for d in('cutouts','panels'): (OUT/d).mkdir(parents=True,exist_ok=True)
    P={k:panel(k) for k in PAN}
    for k,p in P.items(): p.save(OUT/'panels'/f'{k}.png')
    c=cut('7312944',CASTLE,1.125,0,4,1,.6,9); box=c.getchannel('A').getbbox(); save(c,'castle.png',box)
    # paneles ya deformados: capa del tamaño del castillo, recortada a su zona
    q=[(289,520),(784,561),(776,749),(283,762)]; q=[(x-box[0],y-box[1]) for x,y in q]; size=(box[2]-box[0],box[3]-box[1]); xs,ys=zip(*q); pb=(min(xs)-2,min(ys)-2,max(xs)+2,max(ys)+2)
    for k,p in P.items(): warp(p,q,size).crop(pb).save(OUT/'panels'/f'on-{k}.png',optimize=True)
    print('PANEL_BOX %',json.dumps(dict(left=round(pb[0]/size[0]*100,3),top=round(pb[1]/size[1]*100,3),width=round((pb[2]-pb[0])/size[0]*100,3))))
    h=cut('20220521_142107',COMBO,.4,100,26,4); w=warp(P['birthday'],[(382,1203),(870,1129),(878,1518),(385,1523)],h.size); a=h.getchannel('A'); h=Image.alpha_composite(h,w); h.putalpha(a)
    save(h,'combo.png',a.getbbox(),2400)
