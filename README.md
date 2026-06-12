document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    // Usuario y contraseña de prueba
    if(user === "admin" && pass === "arbitro2026") {
        window.location.href = "admin.html"; // Redirige al panel de administrador
    } else {
        document.getElementById('message').innerText = "Credenciales incorrectas";
        document.getElementById('message').style.color = "red";
    }
});
