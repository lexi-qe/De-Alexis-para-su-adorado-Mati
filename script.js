
function abrirCarta(){

    document.getElementById("sobre").classList.toggle("abierto");

}

const fechaInicio = new Date("2025-11-23T00:00:00");

function actualizarContador(){

    const ahora = new Date();

    let diferencia = ahora - fechaInicio;

    let segundos = Math.floor(diferencia / 1000) % 60;
    let minutos = Math.floor(diferencia / (1000*60)) % 60;
    let horas = Math.floor(diferencia / (1000*60*60)) % 24;
    let dias = Math.floor(diferencia / (1000*60*60*24));

    document.getElementById("tiempo").innerHTML =
        dias + " días, " +
        horas + " horas, " +
        minutos + " minutos, " +
        segundos + " segundos ❤️";

}

setInterval(actualizarContador,1000);
actualizarContador();