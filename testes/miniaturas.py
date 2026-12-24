import glob,re,collections,os
import sys
from PIL import Image
G=collections.defaultdict(lambda:collections.defaultdict(list));D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','partes','');tot=0
for f in sorted(glob.glob(sys.argv[1]+'/*.png')):
    p=os.path.basename(f)[:-4].split('_');G[p[0]][p[1] if len(p)>2 else '0'].append(f)
for n,L in G.items():
    r=-(-len(L['0'])//4);o=Image.new('RGBA',(1200,268*r*len(L)))
    for c,F in sorted(L.items()):
        for k,f in enumerate(F):
            i=Image.open(f);assert i.size==(300,268),i.size;o.paste(i,(k%4*300,(k//4+int(c)*r)*268))
    o.save(D+n+'.webp',quality=82,method=6,alpha_quality=80);tot+=os.path.getsize(D+n+'.webp')
print(len(G),tot//1024,'KB')
