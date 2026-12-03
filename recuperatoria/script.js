document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById('loginForm');
    const mensajeError = document.getElementById('mensajeError');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault(); 

            const ru = document.getElementById('ru').value.trim();
            const pass = document.getElementById('pass').value.trim();

            if (ru === "" || pass === "") {
                mensajeError.style.display = 'block';
                mensajeError.textContent = "Error: Debe llenar el R.U. y la Contraseña.";
            } else {
                mensajeError.style.display = 'none';

                alert("¡Inicio de sesión exitoso!\nBienvenido Usuario: " + ru + "\n(Simulación)");
                loginForm.reset();
            }
        });
    }
});