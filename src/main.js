import kaplay from "kaplay";
// import "kaplay/global"; // uncomment if you want to use without the k. prefix

const k = kaplay();
let pconstants = {
  speed: 100,
  sprite: undefined,
  size: 50
}

const jogador = k.add([
  k.pos(600, 80),
  health(10),
  rect(pconstants.size, pconstants.size),
  area({ isSensor: true }),
  "jogador"
]);

const life = add([
  text(`Life:${jogador.hp}`),
  pos(24, 24),
  { value: jogador.health }
])

const lifeRefil = add([
  pos(100, 100),
  rect(10, 10),
  color("red"),
  area({ isSensor: true }),
  "heart"
])

function redrawLife() {
  life.value = jogador.hp;
  life.text = "Life:" + life.value;
}

jogador.onCollide("enemy", (enemy) => {
  jogador.hp--
  redrawLife();
})

jogador.onCollide("heart", (heart) => {
  jogador.hp++;
  redrawLife();
  destroy(heart);
})

// Em vez de deixar o dano ocorrer a gente pode colocar uns coldown nos ataques dos nzombies 
// Ai o inimigo causa o primeiro dano entra em contato, ai roda o setInterval, depois o collideUpdate olha se está disponivel para dar dano novamente, pode funcionar.
// onCollideUpdate("jogador", "enemy", () => {
//   jogador.hp--
//   life.value = jogador.hp;
//   life.text = "Score:" + life.value;
// });

//move jogador 
k.onKeyDown("d", () => {
  jogador.move(pconstants.speed, 0);
})

k.onKeyDown("a", () => {
  jogador.move(-pconstants.speed, 0);
})

k.onKeyDown("w", () => {
  jogador.move(0, -pconstants.speed);
})

k.onKeyDown("s", () => {
  jogador.move(0, pconstants.speed);
})

// k.onUpdate("enemy", (nzombie) => {
//   if (nzombie.pos.x < jogador.pos.x + (pconstants.size / 2)) nzombie.move(pconstants.speed / 2, 0)
//   if (nzombie.pos.x > jogador.pos.x + (pconstants.size / 2)) nzombie.move(-pconstants.speed / 2, 0)
//   if (nzombie.pos.y < jogador.pos.y + (pconstants.size / 2)) nzombie.move(0, pconstants.speed / 2)
//   if (nzombie.pos.y > jogador.pos.y + (pconstants.size / 2)) nzombie.move(0, -pconstants.speed / 2)
// })


class Enemy {
  normalZombie() {
    const posx = Math.floor(Math.random() * 1000)
    const posy = Math.floor(Math.random() * 1000)
    const zombie = k.add([
      k.pos(posx, posy),
      circle(20),
      color("red"),
      area({ isSensor: true }),
      health(5),
      "normal_zombie",
      "enemy"
    ])
    return zombie
  }
}



const enemyMaker = new Enemy();
//porque que ele tá somando a velocidade dos zombies

setInterval(() => {
  enemyMaker.normalZombie();
}, 100)

class Experiencia {
  expAzul(random) {
    k.add([
      pos(random, random),
      color("blue"),
      circle(10),
      "exp",
    ])
  }
}



