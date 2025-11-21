
var x = Math.floor(Math.random() * 101);
console.log("x: " + x); 


var intentos = 0;


function comprobarNumero() {

    var input = document.getElementById('numeroIngresado');
    var valor = parseInt(input.value);
    var resultado = document.getElementById('resultado');
    var contador = document.getElementById('contadorIntentos');

    intentos++;
    contador.textContent = "Intentos: " + intentos;
    

    if (valor < x) {
        resultado.textContent = "El número secreto es MAYOR.";
    } else if (valor > x) {
        resultado.textContent = "El número secreto es MENOR.";
    } else {
        resultado.textContent = "CORRECTO Adivinaste el número ";
    }
    

}