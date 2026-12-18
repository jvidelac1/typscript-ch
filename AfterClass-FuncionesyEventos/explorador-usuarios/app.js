
// ======================================
// 1. REFERENCIAS A LOS ELEMENTOS DEL DOM
// ======================================

const formulario = document.getElementById("formulario");
const inputNombre = document.getElementById("nombre");
const mensaje = document.getElementById("mensaje");
const resultados = document.getElementById("resultados");


// ======================================
// 2. FUNCIÓN PARA MOSTRAR USUARIOS
// ======================================

function mostrarUsuarios(usuarios) {

    resultados.innerHTML = "";

    usuarios.forEach((usuario) => {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("usuario");

        tarjeta.innerHTML = `
            <h3>${usuario.name}</h3>
            <p>Email: ${usuario.email}</p>
            <p>Ciudad: ${usuario.address.city}</p>
            <p>Empresa: ${usuario.company.name}</p>
        `;

        resultados.appendChild(tarjeta);

    });

}


// ======================================
// 3. FUNCIÓN ASÍNCRONA PARA BUSCAR
// ======================================

async function buscarUsuarios(event) {

    event.preventDefault();

    const nombreBuscado = inputNombre.value.trim().toLowerCase();

    // Validamos que el usuario haya ingresado algo
    if (nombreBuscado === "") {
        mensaje.textContent = "Ingresá un nombre.";
        resultados.innerHTML = "";
        return;
    }

    // Mostramos un mensaje mientras esperamos
    mensaje.textContent = "Buscando usuarios...";
    resultados.innerHTML = "";

    try {

        // Consultamos la API
        const respuesta = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Comprobamos si la respuesta HTTP fue correcta
        if (!respuesta.ok) {
            throw new Error("Error al consultar la API");
        }

        // Convertimos la respuesta JSON
        const usuarios = await respuesta.json();

        // Buscamos coincidencias dentro del array
        const usuariosEncontrados = usuarios.filter((usuario) =>
            usuario.name.toLowerCase().includes(nombreBuscado)
        );

        // Comprobamos si encontramos resultados
        if (usuariosEncontrados.length === 0) {

            mensaje.textContent = "No se encontraron usuarios.";
            return;

        }

        // Mostramos los usuarios
        mensaje.textContent = "Resultados encontrados:";
        mostrarUsuarios(usuariosEncontrados);

    } catch (error) {

        mensaje.textContent = "Ocurrió un error: " + error.message;

    }

}


// ======================================
// 4. ESCUCHAMOS EL EVENTO DEL FORMULARIO
// ======================================

formulario.addEventListener("submit", buscarUsuarios);
