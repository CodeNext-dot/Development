let formulario = document.getElementById("login-form");

formulario.addEventListener("submit", function(event){
    event.preventDefault();

    let email = document.getElementById("email").value;
    let senha = document.getElementById("password").value;

    fetch(`http://localhost:3000/login?email=${email}&senha=${senha}`)
    .then(response => response.text())
    .then(data => alert(data));
});