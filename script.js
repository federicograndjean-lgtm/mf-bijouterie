// --- LÓGICA DE MODO OSCURO Y BOTÓN ---
const btnModo = document.getElementById('toggleModo');
const body = document.body;

if (btnModo) {
    btnModo.addEventListener('click', () => {
        body.classList.toggle('modo-oscuro');
        console.log(body.classList.contains('modo-oscuro') ? "Modo oscuro activado" : "Modo claro activado");
    });
}

const btnModo = document.getElementById('toggleModo');
const body = document.body;

if (btnModo) {
    btnModo.addEventListener('click', () => {
        body.classList.toggle('modo-oscuro');
    });
}