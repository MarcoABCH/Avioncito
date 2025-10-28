var avion = {
    posiciones: [
        { x: 134, y: 6, ancho: 30, alto: 20 },
        { x: 70, y: 6, ancho: 40, alto: 40 },
        { x: 38, y: 6, ancho: 40, alto: 40 },
        { x: 101, y: 6, ancho: 40, alto: 40 },
        { x: 166, y: 6, ancho: 40, alto: 40 }
    ],
    indiceAnimacion: 0,
    velocidadMovimiento: 40,
    x: 10,
    y: 10,
    visible: true,
    objetivoX: 0,
    objetivoY: 0,
    tiempoAcumulado: 0,
    tiempoAcumuladoDisparo: 0,
    imagenActual: null,

    // Recentrar el avión en la pantalla
    reiniciarPosicion: function () {
        this.x = framework.canvas.width / 2 - 25;
        this.y = framework.canvas.height - 50;
        this.visible = true;
    },

    actualizarConMouse: function () {
        if (!juegoIniciado) return;
        this.x += (mouse.x - this.x) / this.velocidadMovimiento;
        this.y += (mouse.y - this.y) / this.velocidadMovimiento;
        this.disparar();
    },

    disparar: function () {
        if (!juegoIniciado) return;
        if (this.tiempoAcumuladoDisparo > 0.2) {
            this.tiempoAcumuladoDisparo = 0;
            for (var i = 0; i < framework.objetosDeJuego.length; i++) {
                var obj = framework.objetosDeJuego[i];
                if (obj.nombre === 'bala' && !obj.visible) {
                    obj.x = this.x + 3;
                    obj.y = this.y - 10;
                    obj.visible = true;
                    break;
                }
            }
        }
    },

    choca: function (enemigo) {
        return !(this.x + 25 < enemigo.x ||
                 this.x > enemigo.x + enemigo.ancho ||
                 this.y + 40 < enemigo.y ||
                 this.y > enemigo.y + enemigo.alto);
    },

    actualizar: function (delta) {
        if (!juegoIniciado) return;
        this.tiempoAcumulado += delta;
        this.tiempoAcumuladoDisparo += delta;
        this.actualizarConMouse();
        this.imagenActual = this.posiciones[this.indiceAnimacion];

        // Chequear colisiones con enemigos
        framework.objetosDeJuego.forEach(obj => {
            if (obj.nombre === 'enemigo' && obj.visible && this.choca(obj)) {
                this.visible = false;
                obj.impacto();
                window.vidas--;
                if (window.vidas <= 0) {
                    window.gameOver = true;
                    avion.visible = false;                    
                    framework.togglePause(0);
                } else {
                    // Reposiciona el avión abajo al centro y pausa momentáneamente
                    avion.x = framework.canvas.width / 2 - avion.posiciones[0].ancho / 2;
                    avion.y = framework.canvas.height - avion.posiciones[0].alto - 10;
                    avion.visible = true;
                }
            }
        });
    },

    dibujar: function (ctx) {        
        if (!this.visible) return;
        var img = this.posiciones[this.indiceAnimacion];
        ctx.drawImage(spriteSheet, img.x, img.y, img.ancho, img.alto, this.x, this.y, img.ancho, img.alto);        
    }
};
