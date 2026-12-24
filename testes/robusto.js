// node robusto.js [pasta de saída] [memoria|rede|grafico|leveza|macaco [semente]]. O jogo tem de abrir e seguir em situações ruins.
const {chromium}=require('playwright'),path=require('path');let bad=0,n=0;const URL='file://'+path.resolve(__dirname,'../index.html'),so=process.argv[3];
const ok=(c,t)=>{n++;if(!c){bad++;console.log('FALHOU',t)}};
const LL=['{"est":null}','{"est":{"0":9,"1":"x","999":3}}','{"num":null}','{"num":{"fd":"a"}}','{"prog":null}','{"prog":{"0":[{"c":"zz","n":1}]}}','{"prog":{"0":[null]}}','{"feitas":{"12":[5]}}','{"feitas":3}','{"livre":{"partes":[null]}}','[]','x'];
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const abre=async(o={},antes)=>{const c=await b.newContext({viewport:{width:390,height:740},...o}),p=await c.newPage();p.on('pageerror',e=>ok(0,e.stack.split('\n').slice(0,5).join(' < ')+(p.log?' depois de '+p.log.slice(-10).join(' | '):'')));if(antes)await antes(p);await p.goto(URL,{waitUntil:'commit'});await p.waitForFunction(()=>window.__jogo&&document.querySelectorAll('.mundo').length===4,null,{timeout:30000}).catch(()=>ok(0,'não abriu'));return[c,p]};

// progresso danificado: o jogo abre e aproveita o que presta
if(!so||so==='memoria'){
 const fila=[...LL];await Promise.all([0,1,2].map(async()=>{for(let l;l=fila.shift();){const[c,p]=await abre({},p=>p.addInitScript(l=>{localStorage.setItem('canetei-1',l)},l));
  const r=await p.evaluate(()=>{const J=__jogo;J.C3.leve.on=true;try{for(const f of[0,12,24,108,-1,1])J.abre(f);J.poe('fd');const t=J.texto();J.inicio();return Object.values(J.G.est).every(v=>v>=1&&v<=3)&&/fd\(\d+\)/.test(t)?'':'estado ruim'}catch(e){return e.message}});ok(!r,'memória '+l+': '+r);await c.close()}}));
 {const[c,p]=await abre({},p=>p.addInitScript(()=>{localStorage.setItem('canetei-1','{"est":{"108":3,"114":2,"118":3,"119":1}}')}));const g=await p.evaluate(()=>{const a=JSON.stringify(__jogo.G.est);__jogo.abre(0);return a});ok(g==='{"108":3,"128":2,"141":3,"157":1}','estrelas acompanham as fases que mudaram de lugar: '+g);await c.close()}
 const[c,p]=await abre({},p=>p.addInitScript(()=>{localStorage.setItem('canetei-1','{"est":{"0":3,"12":2},"prog":{"1":[{"c":"fd","n":50}]},"num":{"fd":70},"mudo":true}')}));
 ok(await p.evaluate(()=>{const G=__jogo.G;return G.est[0]===3&&G.est[12]===2&&G.prog[1][0].n===50&&G.num.fd===70&&G.num.rt===90&&G.mudo===true}),'progresso bom é mantido');await c.close()}

// rede que segura tudo o que é de fora; aparelho sem 3D
if(!so||so==='rede'){const fora=[];let[c,p]=await abre({},p=>p.route(/^https?:/,r=>{fora.push(r.request().url())}));ok(!fora.length,'pediu algo de fora: '+fora);
 await p.waitForFunction(()=>[...document.querySelectorAll('.leque .foto')].every(x=>x.style.backgroundImage),null,{timeout:30000}).then(()=>ok(1),()=>ok(0,'desenhos da capa'));
 ok(await p.evaluate(()=>document.fonts.ready.then(()=>[...document.fonts].some(f=>/Gabarito/.test(f.family)&&f.status==='loaded'))),'letras do próprio jogo');await c.close();
 [c,p]=await abre({},p=>p.route(/three/,r=>r.abort()));ok(/não abriu o 3D/.test(await p.locator('#vit').innerText()),'aviso sem 3D');await p.evaluate(()=>{for(const f of[0,12,24,108,-1])__jogo.abre(f)});await c.close()}

// o aparelho desliga o 3D em segundo plano e devolve depois
if(!so||so==='grafico'){const[c,p]=await abre();
 for(const f of[4,36]){await p.evaluate(f=>__jogo.abre(f),f);await p.waitForTimeout(4000);const foto=()=>p.screenshot({clip:{x:12,y:180,width:200,height:300}}).then(b=>b.length),a=await foto();
  await p.evaluate(()=>{const g=document.querySelector('canvas.gl');window.L=(g.getContext('webgl2')||g.getContext('webgl')).getExtension('WEBGL_lose_context');L.loseContext()});await p.waitForTimeout(500);const m=await foto();
  await p.evaluate(()=>L.restoreContext());await p.waitForTimeout(3000);const d=await foto();ok(Math.abs(d-a)<a*.08&&m!==a,`3D devolvido na fase ${f}: ${a}, perdido ${m}, depois ${d}`)}
 // parado, não gasta
 await p.evaluate(()=>{window.q=0;const K=WebGL2RenderingContext,o=K.prototype.drawElements;K.prototype.drawElements=function(...a){q++;return o.apply(this,a)}});await p.waitForTimeout(3000);const x=await p.evaluate(()=>q);await p.waitForTimeout(2000);ok(await p.evaluate(()=>q)===x,'desenha parado');await c.close()}

// toques, arrastos e viradas de tela ao acaso, por 40 segundos
if(!so||so==='macaco'){const sem=+process.argv[4]||1,T=[[390,740],[740,390],[1100,760],[320,568]],log=[];let s=sem*7919,k=0;const r=k=>{s=(s*1103515245+12345)%2147483648;return Math.floor(s/65536)%k};
 const[c,p]=await abre({viewport:{width:T[sem%4][0],height:T[sem%4][1]}});p.log=log;await p.evaluate(()=>{__jogo.C3.leve.on=true});const fim=Date.now()+40000;
 while(Date.now()<fim&&bad<4){k++;const q=r(20);try{
  if(q===0){const f=[r(158),r(50)+108,-1][r(3)];log.push('abre '+f);await p.evaluate(f=>__jogo.abre(f),f)}
  else if(q===1){log.push('voltar');await p.evaluate(()=>{if((history.state||{}).tela!=='ini')history.back()})}
  else if(q===2){log.push('esc');await p.keyboard.press('Escape')}
  else if(q<6){const L=await p.$$('#paleta [data-c],.bl'),A=await p.$('#prog');if(L.length&&A){const x=await L[r(L.length)].boundingBox(),y=await A.boundingBox();if(x&&y){log.push('arrasta');await p.mouse.move(x.x+x.width/2,x.y+x.height/2);await p.mouse.down();await p.mouse.move(y.x+r(Math.ceil(y.width)),y.y+r(Math.ceil(y.height)),{steps:3});if(!r(6))await p.mouse.move(5,5,{steps:2});await p.mouse.up()}}}
  else if(q===6){const w=T[r(4)];log.push('tela '+w);await p.setViewportSize({width:w[0],height:w[1]})}
  else{const h=await p.evaluateHandle(q=>{const L=[...(document.querySelector('dialog[open]')||document).querySelectorAll('button,#mapa')].filter(e=>e.offsetParent&&!e.disabled);return L[q%L.length]},r(9973)),e=h.asElement();if(e){log.push('toca '+await e.evaluate(e=>e.id||e.className+JSON.stringify(e.dataset)));await e.click({timeout:500,force:true}).catch(()=>{})}}
  await p.waitForTimeout(r(5)?30:400);
  const m=await p.evaluate(()=>{const J=__jogo,C=J.C(),S=J.S,e=[];if([C.T.x,C.T.y,C.T.h].some(v=>!isFinite(v)))e.push('posição');if(['ini','mundo','jogo'].filter(i=>!document.getElementById(i).hidden).length!==1)e.push('duas telas');if(document.querySelectorAll('#fan').length>1)e.push('bloco preso no ar');
   if(S.tela==='jogo'){let a=0;for(const b of S.p){if(b.c==='for'){if(a)e.push('for dentro de for');a=1}if(b.c==='fim'){if(!a)e.push('fim solto');a=0}}if(a)e.push('for aberto');if(!J.FASES[S.f].quiz&&J.nl(S.p)>J.mx())e.push('linhas demais');if(/undefined|NaN|null/.test(J.texto()+document.getElementById('dica').textContent+document.getElementById('nome').textContent))e.push('texto')}return e});
  ok(!m.length,`macaco ${sem}: ${m} depois de ${log.slice(-8).join(' | ')}`)}catch(e){if(!/Timeout|detached|closed|destroyed/.test(e.message))ok(0,e.message)}}
 console.log(k,'ações');await c.close()}
// leveza: o que não precisa trabalhar fica parado, e nada pesado carrega antes da hora
if(!so||so==='leveza'){const vis=[],conta=p=>{p.on('request',r=>vis.push(r.url().split('/').pop()));return p.addInitScript(()=>{window.gl=0;window.fo=0;for(const m of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const K=WebGL2RenderingContext.prototype,o=K[m];K[m]=function(...a){gl++;return o.apply(this,a)}}const d=HTMLCanvasElement.prototype.toDataURL;HTMLCanvasElement.prototype.toDataURL=function(...a){fo++;return d.apply(this,a)}})};
 const pronto=(p,q)=>p.waitForFunction(q=>[...document.querySelectorAll(q)].every(x=>x.style.backgroundImage.includes('webp')),q,{timeout:9000}).then(()=>1,()=>0),parado=async(p,ms)=>{for(let t=0,a=-1;t<ms;t+=1000){const g=await p.evaluate(()=>gl);if(g===a)return true;a=g;await p.waitForTimeout(1000)}return false};
 const[c,p]=await abre({},conta);ok(await pronto(p,'.leque .foto'),'miniaturas da capa');ok(!vis.includes('brasoes.js'),'brasões antes da hora');ok(await parado(p,45000),'a capa descansa');
 for(const[k,g]of await p.evaluate(()=>__jogo.MUNDOS.flatMap((m,k)=>m.g.map(g=>[k,g])))){await p.evaluate(([k,g])=>__jogo.vaiMundo(k,g),[k,g]);ok(await pronto(p,'#grade .foto'),'miniaturas do grupo '+g)}
 ok(await p.evaluate(()=>fo)===0,'miniatura fotografada na hora');ok(vis.includes('brasoes.js'),'brasões com as bandeiras');
 await p.evaluate(()=>__jogo.abre(4));ok(await parado(p,20000),'fase parada não redesenha');const g0=await p.evaluate(()=>gl);await p.evaluate(()=>__jogo.poe('fd'));await p.waitForTimeout(800);ok(await p.evaluate(()=>gl)>g0,'a fase acorda ao pôr um bloco');await c.close();
 const[c2,p2]=await abre({},p=>p.route(/webp$/,r=>r.abort()));await p2.evaluate(()=>__jogo.vaiMundo(0));ok(await p2.waitForFunction(()=>[...document.querySelectorAll('#grade .foto')].every(x=>x.style.backgroundImage.startsWith('url("data')),null,{timeout:20000}).then(()=>1,()=>0),'sem as folhas, o jogo fotografa');await c2.close()}
await b.close();console.log('robusto',so||'tudo',n-bad,'de',n);process.exit(bad?1:0)})();
