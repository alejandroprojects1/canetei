# Roda no turtle de verdade o código que o jogo manda copiar e compara posições e cores. Uso: xvfb-run -s "-screen 0 1280x900x24" python3 bandeiras.py bandeiras.json
import json,sys,turtle
from PIL import ImageGrab
d=json.load(open(sys.argv[1]));pior=0;turtle.tracer(0);t=turtle.Turtle()
for c in d['pos']:
    t.reset()
    for b,p in zip(c['p'],c['pos'][1:]):
        n=b['n'];getattr(t,b['c'])(*([] if n is None else n if isinstance(n,list) else [n]));x,y=t.pos()
        pior=max(pior,abs(x-p['x']),abs(y-p['y']),abs((t.heading()-p['h']+180)%360-180))
print(len(d['pos']),'programas, maior diferença',pior);ruim=pior>1e-6
turtle.done=lambda:None
for f in d['R']:
    turtle.clearscreen();turtle.tracer(0);exec(f['texto'],{});turtle.update();c=turtle.getcanvas();c.update();c.update_idletasks()
    x0,y0=c.winfo_rootx()-c.canvasx(0),c.winfo_rooty()-c.canvasy(0);im=ImageGrab.grab();e=0
    for x,y,*cor in f['P']:
        q=im.getpixel((int(round(x0+x)),int(round(y0-y))))[:3];e+=max(abs(a-b) for a,b in zip(q,cor))>3
    print(f['nome'],len(f['P']),'pontos,',e,'diferentes');ruim=ruim or e>2 # até 2 pontos: arredondamento de 1 pixel na ponta de estrelas
sys.exit(ruim)
