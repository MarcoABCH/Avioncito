var enemigo = {
    x: 0,
    y: 0,
    nombre: 'enemigo',
    ancho: 24,
    alto: 20,
    visible: true,
    indiceExplosion: 0,
    acumuladorExplosion: 0,

    impacto: function () {
        this.actualizar = this.actualizarMuerte;
        this.dibujar = this.dibujarMuerte;
    },

    actualizarMuerte: function (delta) {
        this.acumuladorExplosion += delta;
        if (this.acumuladorExplosion > 0.1) {
            this.acumuladorExplosion = 0;
            this.indiceExplosion++;
            if (this.indiceExplosion >= 3) {
                this.indiceExplosion = 0;
                this.y = -20;
                this.x = Math.random() * (framework.canvas.width - this.ancho);
                this.actualizar = this.actualizarNormal;
                this.dibujar = this.dibujarNormal;
            }
        }
    },

    dibujarMuerte: function (ctx) {
        ctx.drawImage(spriteSheet, 216 + (this.indiceExplosion * 16), 100, 24, 15, this.x, this.y, 24, 15);
    },

    actualizarNormal: function (delta) {
        this.y++;
        if (this.y > framework.canvas.height) {
            this.y = -20;
            this.x = Math.random() * (framework.canvas.width - this.ancho);
        }
    },

    dibujarNormal: function (ctx) {
        if (!this.visible) return;
        ctx.drawImage(spriteSheet, 5, 200, 24, 20, this.x, this.y, 24, 20);
    },

    actualizar: function (delta) {},
    dibujar: function (ctx) {}
};
