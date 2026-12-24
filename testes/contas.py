# Compara as contas do jogo com o turtle de verdade. Uso: xvfb-run python3 contas.py casos.json
import json,sys,turtle
casos=json.load(open(sys.argv[1]));turtle.tracer(0);t=turtle.Turtle();pior=0;pts=0;escrito=0
for c in casos:
    t.reset()
    for b,p in zip(c['p'],c['pos'][1:]):
        getattr(t,b['c'])(b['n']);x,y=t.pos()
        dh=abs((t.heading()-p['h']+180)%360-180);pior=max(pior,abs(x-p['x']),abs(y-p['y']),dh);pts+=1
    if 'texto' in c:                       # o texto que o jogo manda copiar, rodado como está
        fim=t.pos();turtle.done=lambda:None;g={};exec(c['texto'],g);f=g['t'].pos();pior=max(pior,abs(f[0]-fim[0]),abs(f[1]-fim[1]));g['t'].hideturtle();escrito+=1
print(len(casos),'programas,',pts,'passos,',escrito,'textos rodados, maior diferença',pior);sys.exit(pior>1e-6)
