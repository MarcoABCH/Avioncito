function login() {      
      const usuario = document.getElementById('username').value.trim();
      const clave = document.getElementById('password').value.trim();

      if (!usuario || !clave) {
        alert('Ingresa usuario y contraseña.');
        return;
      }

      let usuarios = JSON.parse(localStorage.getItem('usuarios')) || {};

      if (usuarios[usuario]) {
        // Validar usuario existente
        if (usuarios[usuario] === clave) {
          alert('¡Bienvenido, ' + usuario + '!');         
          guardaUsuario(usuario);
          window.location.href = 'inicio.html';
        } else {
          alert('Contraseña incorrecta.');
        }
      } else {
        // Registrar nuevo usuario
        usuarios[usuario] = clave;
        //localStorage.setItem('usuarios', JSON.stringify(usuarios));
        guardaUsuario(usuario);
        localStorage.setItem('usuarioActual', usuario);
        alert('Usuario registrado correctamente.');
        window.location.href = 'inicio.html';
      }
}

function guardaUsuario(usuario){
    localStorage.setItem("usuario", JSON.stringify({
        nombre: usuario,
        config: {
            volumenGeneral: 0.5,
            volumenDisparos: 0.5,
            volumenFondo: 0.5,
            volumenColisiones: 0.5
        }
    }));
}