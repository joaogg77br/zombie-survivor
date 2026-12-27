# Coisas que eu quero fazer.

1 - Por algum motivo os inimigos que deveriam estar surgindo de posições aleátorias  estão vindo da mesma direção. Estão todos numa mesma linha, oque deveria estar gerando os itens e nascendo em pos diferentes.
## resolvido
- [x] Bem agora está feito, basicamente é que eu tinha uma unica variavel para gerar as posições, então eu colocva o item x e y na mesma posição oque quando a gente olha como um plano cartesiano a gente estava simplismente pondo os itens numa reta x1,y1. Agora eu deixo os itens serem/estarem em posições diferentes, sem ligação direta entre os pontos, fazendo com que seja possivel algo como x1, y4. 


2 - Os zombies estão se mexendo de formas não naturais, atualmente eles estão.
  x >|< playerPosX -> aumentar o  x pos até que fique igual a do player
  y >|< playerPosY -> aumentar o  y pos até que fique igual a do player

Oque funciona, ele acaba seguindo o player mas o resultado fica meio esquisito.

portanto eu quero que eles se movam mais naturalmente em uma linha reta em direção ao jogador, e fazer também eu quero que os inimigos eles não entrem dentro um do outro eu quero que eles meio que fiquem se empurrando. 
