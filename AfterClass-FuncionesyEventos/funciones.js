//funcion sin parametros
function saludar() {
    console.log("¡Hola, bienvenidos a JavaScript!");
}

// Ejecutamos la función
//saludar();

//Funcion con parametros
function saludarUsuario(nombre) {
    console.log("Hola " + nombre);
}

/*saludarUsuario("Martín");
saludarUsuario("Lucía");
saludarUsuario("Pedro");*/

//Funciones que devuelven resultados
function calcularTotal(precio, cantidad) {
    const total = precio * cantidad;
    return total;
}

const resultado = calcularTotal(1500, 3);

//console.log(resultado);


//Funcion Flecha
const calcularDescuento = (precio, descuento) => {
    return precio - (precio * descuento / 100);
};

console.log(calcularDescuento(10000, 15));