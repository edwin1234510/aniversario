
const inicio = new Date(2025, 4, 4);

const hoy = new Date();

let anios = hoy.getFullYear() - inicio.getFullYear();
let meses = hoy.getMonth() - inicio.getMonth();
let dias = hoy.getDate() - inicio.getDate();

if (dias < 0) {
  meses--;
  const ultimoMes = new Date(hoy.getFullYear(), hoy.getMonth(), 0);
  dias += ultimoMes.getDate();
}

if (meses < 0) {
  anios--;
  meses += 12;
}

document.querySelector("#primero").textContent = anios;
document.querySelector("#segundo").textContent = meses;
document.querySelector("#tercero").textContent = dias;

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "❤";
  
    // posición horizontal aleatoria
    heart.style.left = Math.random() * 100 + "vw";
    // tamaño aleatorio
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    // duración aleatoria
    heart.style.animationDuration = (Math.random() * 3 + 4) + "s";
  
    document.querySelector(".heart-background").appendChild(heart);
  
    // eliminar corazones después de un tiempo
    setTimeout(() => {
      heart.remove();
    }, 7000);
  }
  
  // crear corazones cada 500ms
  setInterval(createHeart, 500);
