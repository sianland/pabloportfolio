
let cursorfuera = document.querySelector(".cursor--large");
let cursordentro = document.querySelector(".cursor--small");

let index_coder = document.getElementById("index-menu-coder")
let index_design = document.getElementById("index-menu-designer")

let indexs = document.querySelectorAll('.index-titles');
let minis = document.querySelectorAll('.minis');
let colormini;
indexs.forEach(index => {

    // let borderInicial = index.style.borderRadius;
    let estilos = getComputedStyle(index);

    let borderInicial = estilos.borderRadius;
    let colorInicial = estilos.background;
    // let colorInicial = index.style.background;

    // para coder
    let bordeDerechoInicial = index_coder.style.getPropertyValue("--borde_derecho")
    let bordeIzquierdoInicial = index_coder.style.getPropertyValue("--borde_izquierdo")


    index.style.background = 'var(--darkcolor)';
    
    index.addEventListener('pointerenter', e => {

        colormini = e.target.children[0].style.background;

        minis.forEach(mini => {
            mini.classList.add('mini-gris');       
        });

        e.target.children[0].style.background = "white";


        indexs.forEach(i => {
            if (i !== e.target) {
                i.children[1].classList.add('gris');
            }
        });

        if (e.target.id === "index-menu-coder") {
            index_coder.style.setProperty("--borde_derecho", "10px 20px 10px 0")
            index_coder.style.setProperty("--borde_izquierdo", "10px 0 10px 20px")

        } else {
            e.target.style.borderRadius = '0'; 
        }

        e.target.style.background = colorInicial;
        cursordentro.style.background = `var(--colortext1)`;
        cursorfuera.style.border = `1px solid var(--darkercolor)`;

        }, false);

    index.addEventListener('pointerleave', e => {
            minis.forEach(mini => {
                mini.classList.remove('mini-gris');
            });

            indexs.forEach(i => {
                i.children[1].classList.remove('gris');
            });

            if (e.target.id === "index-menu-coder") {
                index_coder.style.setProperty("--borde_derecho", bordeDerechoInicial)
                index_coder.style.setProperty("--borde_izquierdo", bordeIzquierdoInicial)
            }

            e.target.children[0].style.background = colormini;
            e.target.style.borderRadius = borderInicial; 
            e.target.style.background = 'var(--darkcolor)';
            cursordentro.style.background = `var(--secondarycolor)`;
            cursorfuera.style.border = `1px solid var(--primarycolor)`;
        }, false);

});


