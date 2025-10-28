var mouse = {
    x: 0,
    y: 0,    
    iniciar: function() {
        framework.canvas.addEventListener('mousemove', function(e) {
            const offset = obtenerOffsetCanvas();
            mouse.x = e.clientX - offset.left;
            mouse.y = e.clientY - offset.top;
        });
    }
};

function obtenerOffsetCanvas() {
    const rect = framework.canvas.getBoundingClientRect();
    return { left: rect.left, top: rect.top };
}
