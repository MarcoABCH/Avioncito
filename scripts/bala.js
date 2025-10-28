var bala = {
    x: 0,
    y: 0,
    ancho: 17,
    alto: 12,
    nombre: 'bala',
    visible: false,
    velocidad: 5,

    actualizar: function (delta) {
        if (!this.visible) return;

        this.y -= this.velocidad;
        if (this.y + this.alto < 0) this.visible = false;

        framework.objetosDeJuego.forEach(obj => {
            if (obj.nombre === 'enemigo' && obj.visible && this.choca(obj)) {
                this.visible = false;
                obj.impacto();
                puntos += 10;
                if (window.sonidoActivado) {
                    sonidoExplosion.currentTime = 0;
                    sonidoExplosion.play().catch(() => {});
                }
            }
        });

        if (this.visible && window.sonidoActivado) {
            sonidoDisparo.currentTime = 0;
            sonidoDisparo.play().catch(() => {});
        }
    },

    choca: function (enemigo) {
        return !(this.x + this.ancho < enemigo.x ||
                 this.x > enemigo.x + enemigo.ancho ||
                 this.y + this.alto < enemigo.y ||
                 this.y > enemigo.y + enemigo.alto);
    },

    dibujar: function (ctx) {
        if (!this.visible) return;
        ctx.drawImage(spriteSheet, 140, 82, 17, 12, this.x, this.y, this.ancho, this.alto);
    }
};
