const promesa = new Promise((resolve, reject) => {

    const operacionExitosa = true;

    if (operacionExitosa) {
        resolve("Operación realizada correctamente");
    } else {
        reject("Ocurrió un error");
    }

});

promesa
    .then((resultado) => {
        console.log(resultado);
    })
    .catch((error) => {
        console.log(error);
    });