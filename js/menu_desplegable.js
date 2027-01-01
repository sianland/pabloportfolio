
// Funcionalidad menú desplegable (hamburguesa)

let nav = document.getElementById("nav");
let navlinks = nav.getElementsByTagName("a");

function toggleNav() {
    // ESta función comprueba si el elemento nav contiene la clase "active"

    // Operador ternario. si nav tiene la clase "active", la elimina
    //                    si nav no tiene la clase, la añade
    nav.classList.contains("active")
        ? nav.classList.remove("active")
        : nav.classList.add("active");
}

function toggleNav2() {
    // Misma función que toggleNav()
    nav.classList.toggle("active"); // hace lo mismo
}

// Detectar el click en el icono
document.getElementById("nav-icon").addEventListener("click", e => {
    e.preventDefault(); // evita que se ejecute el comportamiento predeterminado 
                        // del elemento. (si es un enlace, evita navegar hacia allí)
    toggleNav();
});

// Recorrer todos los enlaces del menú
for (let i = 0; i < navlinks.length; i++) {
    // a cada enlace se le añade el click detector
    navlinks[i].addEventListener("click", () => {
        // cuando el usuario pulsa sobre ellos, se cierra o se abre el menú
        toggleNav();
    });
}