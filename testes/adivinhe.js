// node adivinhe.js [pasta de saída] [contas|jogo|todas|nome da tela]. O mundo Adivinhe. Gera adivinhe.json, que o contas.py confere no Python de verdade.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');let bad=0,n=0;const URL='file://'+path.resolve(__dirname,'../index.html'),saida=process.argv[2]||'/tmp',so=process.argv[3];
const ok=(c,t)=>{n++;if(!c){bad++;console.log('FALHOU',t)}};
const telas=[['celular',390,740,1],['pequeno',360,600,1],['estreito',320,568,1],['alto',412,860,1],['deitado',760,360,1],['tablet',820,1100,1],['tabletdeitado',1100,760,1],['computador',1366,720,0]];
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const abre=async o=>{const c=await b.newContext(o),p=await c.newPage();p.on('pageerror',e=>ok(0,e.message));await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync(process.env.THREE),contentType:'application/javascript'}));await p.route(/fonts\./,r=>r.abort());await p.addInitScript(()=>{addEventListener('DOMContentLoaded',()=>{__jogo.C3.leve.on=true})});await p.goto(URL);return[c,p]};
// vai direto a uma pergunta
const vai=(p,f,r)=>p.evaluate(([f,r])=>{const J=__jogo;J.abre(f);for(let k=0;k<r;k++){J.QS.est='certo';document.getElementById('qseg').onclick()}},[f,r]);
const terminou=p=>p.waitForFunction(()=>__jogo.QS.est!=='roda',null,{timeout:40000}),qual=(p,v)=>p.evaluate(v=>__jogo.QS.ops.findIndex(o=>o.certo===v&&!o.x),v);
if(!so||so==='contas'){const[c,p]=await abre({});const r=await p.evaluate(()=>{const J=__jogo,e=[],C=[],F=J.FASES.slice(108,158);if(J.FASES.length!==158||F.some(f=>!f.quiz||f.q.length!==3))e.push('50 fases com 3 perguntas');
  F.forEach((f,i)=>f.q.forEach((q,k)=>{const nome=`${i+1}.${k+1}`,O=J.opcoes(q).map(s=>({s,p:J.le(s),g:J.simula(J.le(s)).segs}));if(O.length!==(q.t==='c'?3:4))e.push(nome+' número de opções');if(!q.d)e.push(nome+' sem explicação');
   // duas opções com o mesmo desenho deixariam a pergunta sem resposta única
   O.forEach((a,x)=>O.forEach((b,y)=>{if(x!==y&&J.confere(a.g,b.g).ok)e.push(`${nome}: ${a.s} e ${b.s} fazem o mesmo desenho`)}));
   O.forEach(o=>C.push({p:J.plano(o.p).e.map(({c,n})=>({c,n})),pos:J.simula(o.p).pos,texto:J.texto(o.p)}))}));return{e,C}});ok(!r.e.length,r.e.join('\n  '));fs.writeFileSync(path.join(saida,'adivinhe.json'),JSON.stringify(r.C));await c.close()}
// as 150 perguntas: a opção certa passa, cada errada é recusada. Anda passo a passo, sem esperar a animação
if(!so||so==='todas'){const[c,p]=await abre({viewport:{width:390,height:740}});for(let f=108;f<158;f++){const r=await p.evaluate(f=>{const J=__jogo,Q=J.QS,e=[];J.abre(f);for(let r=0;r<3;r++){
   const roda=k=>{J.escolheQ(k);for(let t=0;t<900&&Q.est==='roda';t++)J.passo(5000)},er=t=>e.push(`${f-107}.${r+1} ${t}`),v=Q.vaga;
   for(const k of Q.ops.map((o,k)=>k).filter(k=>!Q.ops[k].certo)){roda(k);if(Q.est!=='escolhe'||!Q.ops[k].x)er('aceitou '+Q.ops[k].s);if(!document.getElementById('dica').classList.contains('erro'))er('erro sem aviso')}
   roda(Q.ops.findIndex(o=>o.certo));if(Q.est!=='certo'||Q.cert)er('certa: '+Q.est+' '+Q.cert);if(v>=0&&document.querySelector('.vazia'))er('linha não preenchida');document.getElementById('qseg').onclick()}
   if(J.G.est[f]!==1)e.push(f+' estrela: '+J.G.est[f]);return e},f);ok(!r.length,r.join('; '))}await c.close()}
if(!so||so==='jogo'){const[c,p]=await abre({viewport:{width:390,height:740},hasTouch:true,isMobile:true});const tap=async s=>{await p.locator(s).tap();await p.waitForTimeout(120)},dica=()=>p.locator('#dica').innerText();
 await tap('[data-m="2"]');ok(await p.locator('#mnome').innerText()==='Adivinhe'&&await p.locator('#grade [data-f]').count()===10&&await p.locator('#conts button').count()===5,'mundo Adivinhe');await tap('[data-f="108"]');ok(await p.locator('#nome').innerText()==='1 Primeiros traços','título');
 ok(/Qual desenho/.test(await dica())&&await p.locator('.qd').count()===4&&await p.locator('.qc').count()===1,'pergunta de desenho');ok(await p.locator('#qseg').isDisabled()&&await p.locator('#rodar').isHidden()&&await p.locator('#vaga').isHidden(),'só escolhe');
 await p.waitForTimeout(700);ok(await p.evaluate(()=>__jogo.C().i===0&&!__jogo.S.e.length),'a caneta espera a escolha');
 // erra e depois acerta: perde a estrela dessa pergunta
 let k=await qual(p,false);await tap(`[data-q="${k}"]`);await terminou(p);ok(/outro desenho/.test(await dica()),'aviso: '+await dica());ok(await p.locator(`[data-q="${k}"]`).isDisabled(),'opção errada fica fechada');
 await tap(`[data-q="${await qual(p,true)}"]`);await terminou(p);ok(/Isso!/.test(await dica())&&await p.locator('#qseg').innerText()==='Continuar','acertou: '+await dica());ok(await p.evaluate(()=>[...document.querySelectorAll('[data-q]')].every(e=>e.disabled)),'opções fechadas no fim');
 await tap('#qseg');ok(/Qual código/.test(await dica())&&await p.locator('.qc').count()===3&&await p.locator('.qd').count()===0,'pergunta de código');
 // dois toques seguidos valem um
 k=await qual(p,true);await p.evaluate(k=>{__jogo.escolheQ(k);__jogo.escolheQ((k+1)%3)},k);await terminou(p);ok(/Isso!/.test(await dica()),'dois toques');await tap('#qseg');
 await tap(`[data-q="${await qual(p,true)}"]`);await terminou(p);ok(await p.locator('#qseg').innerText()==='Ver estrelas','última');await tap('#qseg');await p.waitForTimeout(900);ok(/Acertou 2 de 3/.test(await p.locator('#fim').innerText())&&await p.evaluate(()=>__jogo.G.est[108])===2,'duas estrelas');
 await tap('#fden');ok(await p.locator('#fim').isHidden()&&await p.evaluate(()=>__jogo.QS.r===0&&__jogo.QS.cert===0),'de novo');
 // três certas de primeira; o melhor resultado fica guardado
 for(let r=0;r<3;r++){await tap(`[data-q="${await qual(p,true)}"]`);await terminou(p);await tap('#qseg')}await p.waitForTimeout(900);ok(await p.evaluate(()=>__jogo.G.est[108])===3&&await p.locator('#fden').count()===0,'três estrelas');await tap('#fpr');ok(await p.locator('#nome').innerText()==='2 Direita ou esquerda','próxima fase');
 // sair no meio da corrida não deixa nada para trás
 await tap(`[data-q="${await qual(p,true)}"]`);await tap('#voltar');await p.waitForTimeout(500);ok(await p.locator('#mnome').innerText()==='Adivinhe'&&await p.locator('#mundo').isVisible(),'volta ao mundo');await p.evaluate(()=>__jogo.abre(0));ok(await p.locator('#rodar').isVisible()&&await p.locator('#qz').isHidden()&&await p.locator('#qseg').isHidden()&&await p.locator('#paleta [data-c]').count()>0,'fase comum intacta');
 await tap('#paleta [data-c=fd]');await p.waitForTimeout(500);await p.evaluate(()=>__jogo.abre(110));ok(await p.locator('.bl').count()===0,'blocos da outra fase somem');await p.evaluate(()=>__jogo.abre(12));ok(await p.locator('#meta').isVisible()&&await p.locator('#qz').isHidden(),'bandeira intacta');
 // que linha falta: a linha escolhida entra no código
 await vai(p,114,1);ok(/Que linha falta/.test(await dica())&&await p.locator('.qn').count()===4&&await p.locator('.fal.vazia').innerText()==='?','pergunta de linha');await tap(`[data-q="${await qual(p,false)}"]`);await terminou(p);ok(/Tente outra linha/.test(await dica())&&await p.locator('.fal.vazia').count()===0,'linha errada: '+await dica());await tap(`[data-q="${await qual(p,true)}"]`);await terminou(p);ok(/Isso!/.test(await dica())&&/bk\(100\)/.test(await p.locator('.fal').innerText()),'linha certa');
 // níveis: número contínuo e passagem de um para o outro
 await vai(p,117,2);await tap(`[data-q="${await qual(p,true)}"]`);await terminou(p);await tap('#qseg');await p.waitForTimeout(900);await tap('#fpr');ok(await p.locator('#nome').innerText()==='11 Abre e fecha','do nível 1 para o 2');await tap('#voltar');await p.waitForTimeout(500);ok(await p.locator('#conts [aria-pressed=true]').innerText()==='Ângulos'&&/^11\. /.test(await p.locator('#grade [data-f]').first().innerText()),'nível Ângulos');
 // última fase leva às bandeiras
 await vai(p,157,2);await tap(`[data-q="${await qual(p,true)}"]`);await terminou(p);await tap('#qseg');await p.waitForTimeout(900);ok(await p.locator('#fpr').innerText()==='Bandeiras','depois vêm as bandeiras');await tap('#fpr');ok(await p.locator('#nome').innerText()==='1 Peru','Peru');await c.close()}
for(const[nome,w,h,touch]of telas.filter(t=>!so||t[0]===so)){const[c,p]=await abre({viewport:{width:w,height:h},hasTouch:!!touch,isMobile:!!touch});
 for(let i=0;i<150;i++){const f=108+Math.floor(i/3),r=i%3;await vai(p,f,r);await p.waitForTimeout(20);const e=await p.evaluate(([f,r])=>{const e=[],J=__jogo,z=document.getElementById('qz'),d=document.getElementById('dica'),pl=document.getElementById('plano').getBoundingClientRect();if(z.scrollHeight>z.clientHeight+1)e.push(`código passa da tela: ${z.scrollHeight}/${z.clientHeight}`);
   z.querySelectorAll('.ql').forEach(l=>{if(l.scrollWidth>l.clientWidth+1)e.push('linha cortada: '+l.textContent)});const t=parseFloat(z.style.getPropertyValue('--f'));if(t<9)e.push('letra pequena: '+t);
   document.querySelectorAll('.qn').forEach(b=>{if(b.scrollWidth>b.clientWidth+1)e.push('botão corta: '+b.textContent)});document.querySelectorAll('[data-q],#qseg').forEach(b=>{const q=b.getBoundingClientRect();if(q.left<0||q.top<0||q.right>innerWidth+.5||q.bottom>innerHeight+.5)e.push('fora da tela');if(q.width<44||q.height<40)e.push(`pequeno: ${q.width}x${q.height}`)});
   // a explicação do acerto não pode tomar o plano
   const antes=d.innerHTML;d.innerHTML=J.QZ.d.replace(/<\/span>[^<]*$/,'</span><span><b class="sim">Isso!</b> '+J.FASES[f].q[r].d+'</span>');if(d.offsetHeight>pl.height*.48||d.scrollWidth>d.clientWidth+1)e.push(`explicação grande: ${d.offsetHeight} de ${pl.height}`);d.innerHTML=antes;return e},[f,r]);ok(!e.length,`${nome} ${f-107}.${r+1}: ${[...new Set(e)].join('; ')}`)}
 // o painel final cabe
 await p.evaluate(()=>{__jogo.QS.est='certo';document.getElementById('qseg').onclick()});await p.waitForTimeout(500);const v=await p.evaluate(()=>{const f=document.getElementById('fim'),r=f.getBoundingClientRect();return f.scrollHeight<=f.clientHeight+1&&r.bottom<=innerHeight+1&&[...f.querySelectorAll('button')].every(b=>b.scrollWidth<=b.clientWidth+1)});ok(v,nome+' painel final');await c.close()}
await b.close();console.log('adivinhe',so||'tudo',n-bad,'de',n);process.exit(bad?1:0)})()
