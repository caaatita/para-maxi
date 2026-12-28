
const botonSiguiente = document.getElementById("siguiente");
const zonaBoton = document.querySelector(".zona-boton");
const verguenza = document.getElementById("verguenza");

const inicio = document.getElementById("inicio");
const mensaje = document.getElementById("mensaje");
const final = document.getElementById("final");

const sobre = document.getElementById("sobre");
const abrirCarta = document.getElementById("abrirCarta");
const cartaCompleta = document.getElementById("cartaCompleta");
const continuar = document.getElementById("continuar");

let intentos = 0;

const mensajes = [
    "esto me está dando mucha vergüenza",
    "de verdad, mucha vergüenza",
    "pero... ¿estás seguro?",
    "¿de verdad quieres leer esto?",
    "¿en serio vas a leerlo?",
    "ya está bien, te voy a dejar leerlo"
];

function moverBoton() {
    const ancho = zonaBoton.offsetWidth;
    const alto = zonaBoton.offsetHeight;
    const margen = 15;

    const maxX = window.innerWidth - ancho - margen;
    const maxY = window.innerHeight - alto - margen;

    const nuevaX = margen + Math.random() * Math.max(0, maxX - margen);
    const nuevaY = margen + Math.random() * Math.max(0, maxY - margen);

    zonaBoton.style.position = "fixed";
    zonaBoton.style.left = `${nuevaX}px`;
    zonaBoton.style.top = `${nuevaY}px`;
    zonaBoton.style.margin = "0";
}

botonSiguiente.addEventListener("click", () => {

    if (intentos < mensajes.length) {
        verguenza.style.visibility = "visible";
        verguenza.textContent = mensajes[intentos];

        intentos++;
        moverBoton();

    } else {

        zonaBoton.style.position = "relative";
        zonaBoton.style.left = "auto";
        zonaBoton.style.top = "auto";
        zonaBoton.style.margin = "40px auto 0";

        inicio.classList.remove("activa");
        mensaje.classList.add("activa");
    }

});

abrirCarta.addEventListener("click", () => {

    sobre.classList.add("abierto");
    abrirCarta.disabled = true;
    abrirCarta.textContent = " ";

    setTimeout(() => {
        cartaCompleta.classList.add("visible");
        cartaCompleta.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 900);

});

continuar.addEventListener("click", () => {

    mensaje.classList.remove("activa");
    final.classList.add("activa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
