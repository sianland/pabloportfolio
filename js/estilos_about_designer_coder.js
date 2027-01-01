
// añadir a variable elemento (<p>)
let pText = document.querySelector('#about-me-text').children[0];
// añadir a variable lo que contiene el elemento <p>
let pTextAboutme = document.querySelector('#about-me-text').children[0].innerHTML;

let pTextDesigner = `Soy un apasionado del diseño gráfico, con una experiencia de más de 4 años dentro del sector. Poseo un gran entendimiento en edición de imágenes y hábil en el manejo de programas como Adobe Photoshop e Illustrator. <br><br>
    Me encargo de diseñar catálogos, folletos, banners, diseño de la web y distintos elementos promocionales para tu empresa. Creando y combinando texto e imágenes y establecer la composición y estilo adecuados. <br><br>
    Mi visión es lograr transformar las necesidades de los usuarios en objetos comunicativos
    y atractivos al mismo tiempo: Establecer una buena composición y estilo
    que armonice con los valores e identidad del proyecto.`;
let pTextCoder = `Desde hace más de 5 mases me animé a ser programador y me ha ayudado a ejercitar mucho el coco. A pesar de las dificultades a medida que iba desarrollando código, siempre logro aprender y adaptarme a los problemas encontrando soluciones. <br><br>
    Entre los lenguajes que más domino aparecen HTML, CSS y Javascript. Aunque tengo también experiencia con PHP y distintos frameworks como Bootrstrap o Gsap. <br><br>
    Mi visión es lograr crear paginas web interesantes, donde fluya la creatividad. Desde la concepción de la idea hasta su materialización. Crear una respuesta que logre captar la esencia de tu página web.`;

// Guardo a variables referencia de los botones
let buttonDesigner = document.querySelector('.button-designer');
let buttonAboutme = document.querySelector('.button-aboutme');
let buttonCoder = document.querySelector('.button-coder');

// permite modificar los estilos cuando el usuario hace click en ellos
buttonDesigner.addEventListener('click', e => {
    pText.innerHTML = pTextDesigner;
    rootColor ('var(--green)', 'var(--green)', 'var(--darkgreen)', 'var(--darkgreen)');
    e.target.style.background = 'var(--darkgreen)';
    buttonAboutme.style.background = 'var(--darkgreen)';
    buttonCoder.style.background = 'var(--darkgreen)';
    navegador.style.background = 'var(--darkgreen)';
    
}, false);

buttonAboutme.addEventListener('click', e => {
    pText.innerHTML = pTextAboutme;
    rootColor ('var(--blue)', 'var(--orange)', 'var(--darkblue)', 'var(--darkorange)');
    e.target.style.background = 'var(--darkblue)';
    buttonDesigner.style.background = 'var(--darkblue)';
    buttonCoder.style.background = 'var(--darkblue)';
    navegador.style.background = 'var(--darkcolor)';
    navegador.style.color = 'var(--colortext2)';
}, false);

buttonCoder.addEventListener('click', e => {
    pText.innerHTML = pTextCoder;
    rootColor ('var(--red)', 'var(--red)', 'var(--darkred)', 'var(--darkred)');
    e.target.style.background = 'var(--darkred)';
    buttonDesigner.style.background = 'var(--darkred)';
    buttonAboutme.style.background = 'var(--darkred)';
    navegador.style.background = 'var(--darkred)';
    navegador.style.color = 'var(--darkcolor)';
}, false);


let buttonDesignerT = document.querySelector('#index-menu-designer');
let buttonAboutmeT = document.querySelector('#index-menu-about');
let buttonCodeT = document.querySelector('#index-menu-coder');

buttonDesignerT.addEventListener('click', e => {
    pText.innerHTML = pTextDesigner;
    rootColor ('var(--green)', 'var(--green)', 'var(--darkgreen)', 'var(--darkgreen)');
    buttonDesigner.style.background = 'var(--darkgreen)';
    buttonAboutme.style.background = 'var(--darkgreen)';
    buttonCoder.style.background = 'var(--darkgreen)';
    navegador.style.background = 'var(--darkgreen)';
    
}, false);

buttonAboutmeT.addEventListener('click', e => {
    pText.innerHTML = pTextAboutme;
    rootColor ('var(--blue)', 'var(--orange)', 'var(--darkblue)', 'var(--darkorange)');
    buttonAboutme.style.background = 'var(--darkblue)';
    buttonDesigner.style.background = 'var(--darkblue)';
    buttonCoder.style.background = 'var(--darkblue)';
    navegador.style.background = 'var(--darkcolor)';
    navegador.style.color = 'var(--colortext2)';
}, false);

buttonCodeT.addEventListener('click', e => {
    pText.innerHTML = pTextCoder;
    rootColor ('var(--red)', 'var(--red)', 'var(--darkred)', 'var(--darkred)');
    buttonCoder.style.background = 'var(--darkred)';
    buttonDesigner.style.background = 'var(--darkred)';
    buttonAboutme.style.background = 'var(--darkred)';
    navegador.style.background = 'var(--darkred)';
    navegador.style.color = 'var(--darkcolor)';
}, false);