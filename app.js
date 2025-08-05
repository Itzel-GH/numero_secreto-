/*let titulo = document.querySelector('h1');
titulo.innerHTML = 'Bienvenidos al juego del número secreto';
let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Ingresa un número del 1 al 10';
*/
let numeroSecreto = generarNumeroSecreto(); // variable del numero secreto que es equivalente a la función generarNumeroSecreto
//console.log (numeroSecreto) // muestra en consola el número secreto 
let intentos = 0; // variable para contabilizar intentos 


function asignarTextoElemento(elemento, texto) { // función para simplicar variable y conectar con el HTML con parámetros establecidos para insertar texto
    let elementoHTML = document.querySelector (elemento);// variable del elemento que conecta con el HTML
    elementoHTML.innerHTML = texto; // conexión entre HTML y JS para conectar el texto
    return;   // devuelve el valor que se le asigna a la acción
}

function generarNumeroSecreto() { //función para generar número secreto
    return Math.floor(Math.random()*10)+1;// genera número aleatorio redondeado a entero y va en aumento
}
function verificarIntento() { //función para evaluar los intentos
    let numerosUsuario = parseInt(document.getElementById('valorUsuario').value); // compara el número que ingresa el usuario  analizando el id entre un máximo y mínimo

    if (numerosUsuario == numeroSecreto){ //condición 
        //console.log ('Acertaste') //muestra en consola cuando se cumple la condición 
        asignarTextoElemento ('p', `Acertaste el número en ${intentos} ${(intentos == 1)? 'vez' : 'veces'}`); 
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if (numerosUsuario>numeroSecreto){//condición para saber si el número de usuario es mayor al num. secreto
            asignarTextoElemento('p', 'El número secreto es menor');// se le agina un parrafo donde se muestre el mensaje de 'El número secreto es menor' (enlazado con el HTML)
        } else{//contradición de la condición 
            asignarTextoElemento ('p', 'El número secreto es mayor');// asignación de parrafo para mostrar 'El número secreto es mayor'(enlazdao con el html para mostrarlo en pantalla)
        }
        intentos++; //aumenta más un intento cada que se realice la acción intentos
        limpiarCaja();//en cada intento se limpia la caja hasta acertar
    }
    return// devuelve el valor que se le asigna a la acción 
    
}

function limpiarCaja() {//función elaborada para limpiar caja
    document.querySelector("#valorUsuario").value = '';// evaluación del valor que ingrese el usuario según lo reflejado en el HTML
}

function condicionesIniciales() {//función para establecer la condición visual del texto 
    asignarTextoElemento ('h1', 'Bienvenidos al juego del número secreto');// simplificamos la variable título,el tomar parte del HTML y el conectar con "asignarTextoElemento"
    asignarTextoElemento ('p', 'Ingresa un número del 1 al 10');// simplificamos la variable párrafo, el tomar parte del HTML y el conectar con "asignarTextoElemento"
    numeroSecreto=generarNumeroSecreto();//llamado de la variable num.secret. para asignarle al la función 'generarNumeroSecreto'
    intentos = 1; // llamado de la variable intentos para iniciar en el num. 1 (primer intento)
    console.log(numeroSecreto) //reflejar en consolar la variable num. secret.
}
function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true')
}
condicionesIniciales();



