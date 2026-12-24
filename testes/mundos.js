// node mundos.js [pasta de saída] [jogo|nome da tela]. Abertura, mundos, continentes e o caminho de volta.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');let bad=0,n=0;const URL='file://'+path.resolve(__dirname,'../index.html'),so=process.argv[3];
const ok=(c,t)=>{n++;if(!c){bad++;console.log('FALHOU',t)}};
const telas=[['celular',390,740,1],['pequeno',360,600,1],['estreito',320,568,1],['alto',412,860,1],['deitado',760,360,1],['tablet',820,1100,1],['tabletdeitado',1100,760,1],['computador',1366,720,0]];
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const abre=async o=>{const c=await b.newContext(o),p=await c.newPage();p.on('pageerror',e=>ok(0,e.message));await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync(process.env.THREE),contentType:'application/javascript'}));await p.route(/fonts\./,r=>r.abort());await p.addInitScript(()=>{addEventListener('DOMContentLoaded',()=>{__jogo.C3.leve.on=true})});await p.goto(URL);return[c,p]};
if(!so||so==='jogo'){const[c,p]=await abre({viewport:{width:390,height:740},hasTouch:true,isMobile:true});const tap=async s=>{await p.locator(s).tap();await p.waitForTimeout(500)},onde=()=>p.evaluate(()=>['ini','mundo','jogo'].filter(i=>!document.getElementById(i).hidden).map(i=>i==='mundo'?'mundo '+document.getElementById('mnome').textContent+' '+__jogo.S.g:i==='jogo'?'jogo '+__jogo.S.f:i).join('+')),ve=async(q,t)=>{const o=await onde();ok(o===q,`${t}: ${o}, esperado ${q}`)},atras=async()=>{await p.goBack().catch(()=>{});await p.waitForTimeout(400)};
 await ve('ini','começo');ok(await p.locator('.mundo').count()===4,'quatro mundos');
 await tap('[data-m="0"]');await ve('mundo Formas 0','abre Formas');ok(await p.locator('#conts').isHidden()&&await p.locator('#grade [data-f]').count()===12,'12 formas, sem continentes');
 await tap('#sai');await ve('ini','sai do mundo');
 await tap('[data-m="3"]');await ve('mundo Bandeiras 12','abre Bandeiras');ok(await p.locator('#conts button').count()===7,'7 grupos de bandeiras');
 const vistos=[];for(const g of[12,36,48,60,72,84,96]){await tap(`[data-g="${g}"]`);await ve('mundo Bandeiras '+g,'continente '+g);vistos.push(...await p.evaluate(()=>[...document.querySelectorAll('#grade [data-f]')].map(x=>+x.dataset.f)));ok(await p.locator('#conts [aria-pressed=true]').count()===1,'um continente marcado');ok(await p.locator('#mnota').innerText()!==''===(g===12||g>=84),'nota do continente')}
 ok(new Set(vistos).size===84&&vistos.every(f=>f>=12&&(f<24||f>35)),'as 84 bandeiras aparecem uma vez');
 // fase → continente → abertura, pelo botão da tela e pelo botão do aparelho
 await tap('[data-g="60"]');await tap('[data-f="70"]');await ve('jogo 70','abre a Síria');await tap('#voltar');await ve('mundo Bandeiras 60','volta ao Oriente Médio');await tap('[data-f="65"]');await atras();await ve('mundo Bandeiras 60','voltar do aparelho');await atras();await ve('ini','voltar de novo');
 // Jogar leva à próxima fase; de lá, voltar mostra o mundo dela
 await tap('#jogar');await ve('jogo 0','Jogar');await tap('#voltar');await ve('mundo Formas 0','volta ao mundo da fase');await tap('#sai');await ve('ini','e à abertura');
 // passar de um mundo para o outro com Próxima
 await tap('[data-m="0"]');await tap('[data-f="11"]');await p.evaluate(()=>__jogo.abre(24));await tap('#voltar');await ve('mundo Repetição 24','mundo da última fase jogada');await tap('#sai');await ve('ini','abertura depois de trocar de mundo');
 await tap('#livre');await ve('jogo -1','modo livre');await tap('#voltar');await ve('ini','modo livre volta à abertura');
 // janela aberta: o voltar do aparelho fecha a janela junto
 await p.evaluate(()=>__jogo.abre(12));await tap('#paleta [data-c=color]');await atras();ok(!await p.evaluate(()=>!!document.querySelector('dialog[open]')),'janela fechada');await ve('ini','sai da fase com janela');
 // progresso
 await p.evaluate(()=>{const J=__jogo;for(let i=0;i<12;i++)J.G.est[i]=3;for(let i=12;i<24;i++)J.G.est[i]=2;J.G.est[36]=3;J.inicio()});ok(/12 de 12/.test(await p.locator('[data-m="0"]').innerText())&&/13 de 84/.test(await p.locator('[data-m="3"]').innerText()),'progresso nos cartões');await tap('[data-m="3"]');await ve('mundo Bandeiras 36','abre no primeiro continente incompleto');ok(/3 de 36/.test(await p.locator('#mtot').innerText()),'estrelas do continente');
 // sem histórico no navegador, os botões continuam funcionando
 await p.evaluate(()=>{history.pushState=history.replaceState=()=>{throw 1};history.back=()=>{throw 1};__jogo.inicio()});await tap('[data-m="1"]');await tap('[data-f="24"]');await tap('#voltar');await ve('mundo Repetição 24','sem histórico: mundo');await tap('#sai');await ve('ini','sem histórico: abertura');await c.close()}
for(const[nome,w,h,touch]of telas.filter(t=>!so||t[0]===so)){const[c,p]=await abre({viewport:{width:w,height:h},hasTouch:!!touch,isMobile:!!touch});
 for(const cheio of[0,1]){await p.evaluate(k=>{const J=__jogo;if(k)for(let i=0;i<158;i++)J.G.est[i]=3;J.inicio()},cheio);
  const ver=sel=>p.evaluate(sel=>{const e=[];document.querySelectorAll(sel).forEach(x=>{const r=x.getBoundingClientRect();if(!r.width)return;const t=x.innerText.replace(/\s+/g,' ').slice(0,30);if(r.left<0||r.right>innerWidth+.5)e.push('fora: '+t);if(x.scrollWidth>x.clientWidth+1)e.push('corta: '+t);if(r.height<44||r.width<44)e.push('pequeno: '+t)});if(document.documentElement.scrollWidth>innerWidth)e.push('largura');return e},sel);
  let e=await ver('.mundo,#jogar,#livre');ok(!e.length,`${nome} abertura ${cheio}: ${e}`);for(const[k,gs]of[[0,[0]],[1,[24]],[2,[108,118,128,138,148]],[3,[12,36,48,60,72,84,96]]])for(const g of gs){await p.evaluate(([k,g])=>__jogo.mundo(k,g),[k,g]);e=await ver('#mundo button');const t=await p.evaluate(()=>{const a=document.getElementById('mnome'),r=a.getBoundingClientRect(),q=document.getElementById('mtot').getBoundingClientRect();return a.scrollWidth<=a.clientWidth+1&&(!q.width||q.right<=innerWidth&&q.left>=r.right-1)});ok(!e.length&&t,`${nome} mundo ${k} grupo ${g}: ${e}${t?'':' título'}`)}
  await p.evaluate(()=>__jogo.inicio())}
 // todos os desenhos acabam aparecendo
 await p.evaluate(()=>__jogo.mundo(3,72));await p.waitForFunction(()=>[...document.querySelectorAll('#grade .foto')].every(x=>x.style.backgroundImage.startsWith('url')),null,{timeout:20000}).then(()=>ok(1,''),()=>ok(0,nome+': desenhos dos cartões'));await c.close()}
await b.close();console.log('mundos',so||'tudo',n-bad,'de',n);process.exit(bad?1:0)})()
