var framework = {
    ultimoCuadro: 0,
    tiempoAcumulado: 0,
    contexto: null,
    canvas: null,
    objetosDeJuego: [],
    pausado: false, // estado de pausa

    iniciar: function () {
        "use strict";
        var self = this;

        this.canvas = document.getElementById("miCanvas");
        this.contexto = this.canvas.getContext("2d");

        // Ajustar tamaño dinámicamente
        this.ajustarCanvas();

        // Tecla para pausar/reanudar
        window.addEventListener('keydown', function (e) {
            if (e.key.toLowerCase() === 'p') {
                self.togglePause(window.vidas);
            }
        });

        // Detectar redimensionamiento
        window.addEventListener('resize', () => self.ajustarCanvas());

        // requestAnimationFrame cross-browser
        window.obtenerCuadroAnimacion = (function () {
            return (
                window.requestAnimationFrame ||
                window.webkitRequestAnimationFrame ||
                window.mozRequestAnimationFrame ||
                window.oRequestAnimationFrame ||
                window.msRequestAnimationFrame ||
                function (callback) { window.setTimeout(callback, 1000 / 60); }
            );
        })();

        obtenerCuadroAnimacion(self.buclePrincipal);
    },

    ajustarCanvas: function () {
        // 80% de la ventana o tamaño fijo si quieres
        this.canvas.width = Math.min(640, window.innerWidth * 0.8);
        this.canvas.height = Math.min(480, window.innerHeight * 0.8);

        // Recalcular posiciones iniciales de objetos
        this.objetosDeJuego.forEach(obj => {
            if (obj.nombre === 'avion') {
                obj.x = this.canvas.width / 2 - obj.ancho / 2;
                obj.y = this.canvas.height - obj.alto - 10;
            }
            if (obj.nombre === 'enemigo') {
                // Reubicamos enemigos dentro del canvas
                obj.x = Math.random() * (this.canvas.width - obj.ancho);
                obj.y = Math.random() * (this.canvas.height / 2);
            }
        });
    },

    togglePause: function (nvidas) {
        this.pausado = !this.pausado;
        this.actualizarBotones();
        var texto = 'PAUSA';

        if(nvidas == undefined || nvidas <= 0) {
            texto = 'GAME OVER';
        }

        if (this.pausado) {
            this.contexto.fillStyle = "rgba(0, 0, 0, 0.6)";
            this.contexto.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.contexto.fillStyle = "white";
            this.contexto.font = "48px Arial";
            this.contexto.fillText(texto, this.canvas.width / 2 - 90, this.canvas.height / 2);

            if (window.sonidoActivado) sonidoPista.pause();
        } else {
            if (window.sonidoActivado) sonidoPista.play().catch(() => {});
        }
    },

    actualizarBotones: function () {
        const btnPausar = document.getElementById("Pausar");
        const btnContinuar = document.getElementById("Continuar");
        if (this.pausado) {
            btnPausar.style.display = "none";
            btnContinuar.style.display = "inline-block";
        } else {
            btnPausar.style.display = "inline-block";
            btnContinuar.style.display = "none";
        }
    },

    buclePrincipal: function () {
        var esteCuadro = new Date().getTime(),
            delta = (esteCuadro - framework.ultimoCuadro) / 1000;

        framework.ultimoCuadro = esteCuadro;

        if (!framework.pausado) {
            framework.tiempoAcumulado += delta;
            framework.contexto.clearRect(0, 0, framework.canvas.width, framework.canvas.height);

            framework.objetosDeJuego.forEach(obj => {
                obj.actualizar(delta);
                obj.dibujar(framework.contexto);
            });
        }

        obtenerCuadroAnimacion(framework.buclePrincipal);
    },

    obtenerPosicionMouse: function (event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        return { x, y };
    }
};
