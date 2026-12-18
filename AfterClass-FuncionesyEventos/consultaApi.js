/*fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => {
        return response.json();
    })
    .then((usuarios) => {
        console.log(usuarios);
    })
    .catch((error) => {
        console.log("Error:", error);
    });*/

    async function obtenerUsuarios() {

    try {

        const respuesta = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!respuesta.ok) {
            throw new Error("No se pudieron obtener los usuarios");
        }

        const usuarios = await respuesta.json();

        console.log(usuarios);

    } catch (error) {

        console.log("Error:", error.message);

    }

}

obtenerUsuarios();