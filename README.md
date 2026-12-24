# Canetei!

**Desenhe com código.** O estudante arrasta blocos de Python e uma caneta 3D risca a forma num plano cartesiano. Cada bloco é uma linha de verdade do `turtle`.

- `t.fd(100)`: anda para a frente
- `t.bk(50)`: anda de ré
- `t.rt(90)`: gira à direita
- `t.lt(90)`: gira à esquerda

## Como jogar

1. Escolha uma das 12 fases, da linha à estrela.
2. Arraste os blocos para a área de código, à direita. Tocar no bloco também coloca.
3. A caneta risca na hora. Toque num bloco do programa para mudar o número, repetir ou tirar.
4. Traço fora do desenho fica vermelho, e a linha com problema é marcada.

O botão `< >` mostra o programa em Python, pronto para copiar e rodar no computador.

O jogo confere o desenho, não o código: qualquer caminho certo vale. Usar poucos blocos dá mais estrelas. O progresso fica guardado só no aparelho.

## Arquivos

- `index.html`: o jogo inteiro. Precisa de internet para carregar o three.js e as letras.
- `testes/jogo.js`: conferência, arrastar com dedo e mouse e telas (Playwright).
- `testes/contas.py`: compara as contas do jogo com o `turtle` do Python.

Para testar: `THREE=caminho/three.min.js node testes/jogo.js /tmp` e depois `xvfb-run python3 testes/contas.py /tmp/casos.json`.
