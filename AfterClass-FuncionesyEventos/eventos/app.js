const boton = document.getElementById("btnSaludar");

function mostrarSaludo() {
    alert("¡Hola! Aprendiendo JavaScript");
}
boton.addEventListener("click", mostrarSaludo);

const formulario = document.getElementById("formulario");
const inputNombre = document.getElementById("nombre");
const resultado = document.getElementById("resultado");

function mostrarNombre(event) {
     event.preventDefault();
    const nombre = inputNombre.value.trim();
    
    if (nombre===""){
        resultado.textContent = "Debes ingresar un nombre"
        return
    }

    resultado.textContent = "Bienvenido/a " + nombre;
}

formulario.addEventListener("submit", mostrarNombre);