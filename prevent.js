/*


event.target 
event.currentTarget
eventpreventDefault()
*/

let boton = document.getElementById("boton1");
function mostrarAlerta() {
    alert("Se hizo click en el boton 1");
// event.target; es elñ elemento que disparo el evento, en este caso el boton.
}
boton.addEventListener("click", mostrarAlerta);
// el mensaje de alerta se mostrara en el evento que disparo el evento, en este caso el boton. 
// el mensaje mostrara algo como: [object HTMLButtonElement]

let div = document.getElementById("divbtn2");
function readmessage(event)  {// recibe el evento como parametro
    alert(event.concurrentTarget);
     // event.currentTarget es el elemento que tiene el evento, en este caso el div.
}
div.addEventListener("click", readmessage); 
//el mensaje de alerta 
// el mensaje mostrara algo como: [object HTMLDivElement]

let enlace = document.getElementById("enlace");
function blockenlace(event) {
    event.preventDefault();

}
