
// Script para cambiar dinámicamente los colores de la web

const r = document.documentElement; // más directo que el de abajo
// let r = document.querySelector(':root');
function rootColor (primarycolor, secondarycolor, primarydarkercolor, secondarydarkercolor) {
    // setProperty() modifica el valor de una propiedad CSS
    r.style.setProperty('--primarycolor', primarycolor);
    r.style.setProperty('--secondarycolor', secondarycolor);
    r.style.setProperty('--secondarydarkercolor', secondarydarkercolor);
    r.style.setProperty('--primarydarkercolor', primarydarkercolor);
}
