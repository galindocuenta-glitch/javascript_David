let formualario =
document.querySelector("#formulario");

formualario.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();
        console.log(" Formulario Enviado");
    }
);

let nombre =
document.querySelector("#nombre");
formualario.addEventListener(
    "submit",
    function(event) {
        event.preventDefault();
        console.log(nombre.value);
    }
);