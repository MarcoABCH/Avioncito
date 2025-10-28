document.addEventListener("DOMContentLoaded", function () {     
    
    const data = JSON.parse(localStorage.getItem("usuario"));
    if (!data) {        
        window.location.href = "index.html";
        return;
    }

    document.getElementById("nombreJugador").textContent = data.nombre;
    document.getElementById("volumenGeneral").value = ((data.config?.volumenGeneral) ?? 0.5)*100;
    document.getElementById("volumenDisparos").value = ((data.config?.volumenDisparos) ?? 0.5)*100; 
    document.getElementById("volumenFondo").value = ((data.config?.volumenFondo) ?? 0.5)*100;
    document.getElementById("volumenColisiones").value = ((data.config?.volumenColisiones) ?? 0.5)*100;

    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000);
});

function actualizarFechaHora() {
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString();
    const hora = ahora.toLocaleTimeString();
    document.getElementById("fechaHora").textContent = `${fecha} ${hora}`;
}

function guardarConfiguracion() {    
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    if (!usuario) return;

    usuario.config = {
    volumenGeneral: document.getElementById("volumenGeneral").value,
    volumenDisparos: document.getElementById("volumenDisparos").value,
    volumenFondo: document.getElementById("volumenFondo").value,
    volumenColisiones: document.getElementById("volumenColisiones").value
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));
    alert("Configuración guardada correctamente");
}

function jugar() {
    window.location.href = "game.html";
}

function salir() {
    localStorage.removeItem("usuario");
    window.location.href = "index.html";
}