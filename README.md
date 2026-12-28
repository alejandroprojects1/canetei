# Canetei!

**Desenhe com código.** O estudante arrasta blocos de Python e uma caneta 3D risca a forma num plano cartesiano. Cada bloco é uma linha de verdade do `turtle`.

- `t.fd(100)`: anda para a frente
- `t.bk(50)`: anda de ré
- `t.rt(90)`: gira à direita
- `t.lt(90)`: gira à esquerda

Nas bandeiras entram `t.goto(x, y)`, `t.home()`, `t.pu()`, `t.pd()`, `t.color()`, `t.begin_fill()`, `t.end_fill()`, `t.circle()` e `t.dot()`.

## Como jogar

1. Escolha um mundo: **Formas**, **Repetição**, **Adivinhe**, **Bandeiras** ou **Brasil**. Nas bandeiras, escolha também o continente ou a região. Depois, escolha a fase.
2. Arraste os blocos para a área de código, à direita. Tocar no bloco também coloca.
3. A caneta risca na hora. Toque num bloco do programa para mudar o número, repetir ou tirar.
4. Traço fora do desenho fica vermelho, e a linha com problema é marcada.

O botão `< >` mostra o programa em Python, pronto para copiar e rodar no computador.

O jogo confere o desenho, não o código: qualquer caminho certo vale. Usar poucos blocos dá mais estrelas. O progresso fica guardado só no aparelho.

## Repetição com `for`

São 12 fases, depois das formas. As linhas são limitadas: só dá para resolver repetindo.

- O bloco `for` abraça as linhas até o seu pé. Arraste o pé para mudar o que repete.
- Ao montar, a caneta faz só a primeira volta. **Rodar** faz todas e mostra a contagem.
- Um `for` não entra em outro `for`.

## Adivinhe

São 50 fases com 3 perguntas cada, para ler o código antes de rodar. Vão em 5 níveis de 10: Passos, Ângulos, Repetição, Padrões e Mestre. O `for` entra na fase 21.

- **Qual código faz este desenho?** Escolha entre 3 códigos.
- **Qual desenho este código faz?** Escolha entre 4 desenhos.
- **Que linha falta no código?** Escolha entre 4 linhas.
- Depois da escolha, a caneta roda o código linha por linha. No erro, dá para ver onde o traço sai do desenho.
- Cada acerto na primeira tentativa vale uma estrela. Quem termina ganha pelo menos uma.
- A ordem das opções muda a cada vez. As letras A, B, C e D ajudam a votar em turma.

## Modo livre

Folha em branco, todos os blocos e 12 cores.

- O desenho tem até 8 partes, cada uma com até 12 linhas. Toque no número para voltar a uma parte e no **+** para abrir outra.
- O botão amarelo transforma o desenho em bandeira. Dali dá para copiar o código e guardar a imagem.
- O desenho fica salvo só no aparelho.

## Bandeiras

São 84: 24 da África, em duas partes, e 12 de cada um dos outros grupos: América do Sul, Europa, Ásia, Oriente Médio e Oceania. Kuwait, Catar e Emirados Árabes estão na Ásia. Fiji e Tuvalu ficaram fora da Oceania. Cada bandeira é feita em partes, com um programa curto em cada uma. Algumas partes já vêm prontas.

- O `goto` abre um mapa: toque no ponto e veja o par (x, y).
- O jogo confere o que se vê no papel. Risco fora do lugar pede `pu`.
- No Python, a estrela riscada fica com um buraco no meio. O `dot` tapa.
- Brasões, sóis completos, estrelas da Venezuela e a faixa do Brasil aparecem no fim. Eles não entram no código.
- Medidas arredondadas para números inteiros. Peru, Bolívia e Venezuela aparecem sem o brasão.

Desenhos dos brasões: pacote `svg-country-flags`, feito com arquivos do Wikimedia Commons.

## Brasil

As bandeiras dos 26 estados e do Distrito Federal, em 5 regiões. Em cada região, a ordem vai da mais simples à mais longa.

- Piauí, Goiás e São Paulo usam o `for` nas listras. Minas Gerais usa o `for` no triângulo.
- Brasões, frases, o Sol do Tocantins, o arco-íris de Pernambuco e as estrelas do Amazonas aparecem no fim. Eles não entram no código.
- Medidas e cores seguem os arquivos do Wikimedia Commons, em domínio público, reunidos no pacote `flags-brasil`. As medidas foram arredondadas.

## Arquivos

- `index.html`: o jogo.
- `partes/`: three.js, letras e brasões das bandeiras. O jogo não busca nada em outros sites. Se faltar o three.js, tenta o cdnjs; se faltar o resto, abre com letra comum e sem os brasões.
- `testes/jogo.js`: conferência, arrastar com dedo e mouse e telas (Playwright).
- `testes/bandeiras.js`: o mesmo para as bandeiras.
- `testes/bandeiras.py`: roda o código das 111 bandeiras no `turtle` e compara as cores na tela.
- `testes/repetir.js`: o mesmo para o `for`. Gera `repetir.json`, que o `contas.py` também confere.
- `testes/adivinhe.js`: as 150 perguntas. Gera `adivinhe.json`, que o `contas.py` também confere.
- `testes/livre.js`: o modo livre. Gera `livre.json`, que o `bandeiras.py` também confere.
- `testes/mundos.js`: a abertura, os mundos, os continentes e o caminho de volta.
- `testes/robusto.js`: progresso danificado, rede ruim, 3D desligado pelo aparelho e toques ao acaso.
- `testes/contas.py`: compara as contas do jogo com o `turtle` do Python.

Para testar: `THREE=caminho/three.min.js node testes/jogo.js /tmp` e depois `xvfb-run python3 testes/contas.py /tmp/casos.json`.

## Cada Bandeira, um Mundo

`fichas/canetei-cada-bandeira-um-mundo.pdf` é um caderno de 14 páginas, com capa em vetor e campos para digitar ou escrever à mão. O percurso tem três etapas:

1. Escolher uma bandeira, entre 27 do Brasil e 84 de países, e desenhá-la no Canetei.
2. Passar o código para o caderno. Quando ele é longo, a janela Python copia 60 linhas por vez, uma parte para cada quadro.
3. Criar a própria bandeira no Modo livre.

Nos mundos Bandeiras e Brasil, os botões **Caderno em PDF** e **Criar a minha bandeira** levam a cada etapa. Teste: `testes/caderno.js`.

## Fichas para imprimir

`fichas/canetei-fichas-adivinhe.pdf` tem duas partes, com uma folha A4 por fase do Adivinhe em cada uma. Parte 1: ler o código e desenhar. Parte 2: ver a figura e escrever o código. Imprima em tamanho real (100%).

No plano e nas fichas, um quadradinho sempre vale 10 passos.

Em Adivinhe, **Conferir ficha** abre os 150 desafios impressos para montar o código do papel e ver se ele forma a figura. O endereço com `#f12` abre direto a ficha 12: é o que o QR code da folha faz. Teste: `testes/fichas.js`.

## Miniaturas

Os desenhos dos cartões ficam prontos em `partes/*.webp`, uma folha por grupo, para o jogo abrir rápido. Se mudar ou criar uma fase, refaça as folhas:

```
mkdir -p /tmp/mini
node testes/miniaturas.js /tmp/mini
python3 testes/miniaturas.py /tmp/mini
```
