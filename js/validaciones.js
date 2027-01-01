function addError(inputnombre, errorMessage) {
    let input = document.getElementById(`${inputnombre}`);
    let span = document.querySelector(`#${inputnombre}>span`);
    if (span !== null) {
        span.textContent += ' (' + errorMessage + ')';
    }
}

function removeErrors() {
    let spans = document.querySelectorAll(`span`);
    spans.forEach(span => {
        span.textContent = '';
    });
}

const form = document.forms[0];
form.noValidate = true;


// name input -------------------------------------------
let name = form.elements['name'];
name.addEventListener('invalid', function(e) {
    const name = e.target;
    let errorMessage = '';

    if (name.validity.valueMissing) {
      errorMessage = 'Campo requerido';
    } else if (name.validity.tooLong) {
      errorMessage = `Máximo ${name.maxLength} caracteres`;
    } else if (name.validity.tooShort) {
      errorMessage = `Mínimo ${name.minLength} caracteres`;
    }

    name.setCustomValidity(errorMessage);
    if (name.validationMessage !== '') {
        name.classList.add('fondoinputinvalido');
        addError('inputnombre', errorMessage);
    }
}, false);
name.addEventListener('focus', (e) => {e.target.classList.add('inputvalidacion');
                                       e.target.classList.remove('fondoinputinvalido');
                                       
                                    }, false);
name.addEventListener('focusout', (e) => {e.target.classList.remove('inputvalidacion');}, false);


// lastname input -------------------------------------------
let lastname = form.elements['lastname'];
lastname.addEventListener('invalid', function(e) {
    const lastname = e.target;
    let errorMessage = '';

    if (lastname.validity.valueMissing) {
      errorMessage = 'Campo requerido';
    } else if (lastname.validity.tooLong) {
      errorMessage = `Máximo ${lastname.maxLength} caracteres`;    
    } else if (lastname.validity.tooShort) {
      errorMessage = `Mínimo ${lastname.minLength} caracteres`;
    }

    lastname.setCustomValidity(errorMessage);
    if (lastname.validationMessage !== '') {
        lastname.classList.add('fondoinputinvalido');
        addError('inputapellido', errorMessage);
    }
}, false);
lastname.addEventListener('focusin', (e) => {e.target.classList.add('inputvalidacion');
                                       e.target.classList.remove('fondoinputinvalido');
                                    }, false);
lastname.addEventListener('focusout', (e) => {e.target.classList.remove('inputvalidacion');}, false);



// email input -------------------------------------------
let email = form.elements['email'];
email.addEventListener('invalid', function(e) {
    const email = e.target;
    let errorMessage = '';

    if (email.validity.valueMissing) {
      errorMessage = 'Campo requerido';
    } else if (email.validity.typeMismatch) {
      errorMessage = `El patrón email no coincide`;    
    } else if (email.validity.tooLong) {
      errorMessage = `Demasiado largo, no válido`;    
    } else if (email.validity.tooShort) {
      errorMessage = `Demasiado corto, no válido`;
    } 

    email.setCustomValidity(errorMessage);
    if (email.validationMessage !== '') {
        email.classList.add('fondoinputinvalido');
        addError('inputemail', errorMessage);
    }
}, false);
email.addEventListener('focusin', (e) => {e.target.classList.add('inputvalidacion');
                                       e.target.classList.remove('fondoinputinvalido');
                                    }, false);
email.addEventListener('focusout', (e) => {e.target.classList.remove('inputvalidacion');}, false);



// dni input -------------------------------------------
let dni = form.elements['dni'];
dni.addEventListener('invalid', function(e) {
    const dni = e.target;
    let errorMessage = '';

    if (dni.validity.valueMissing) {
      errorMessage = 'Campo requerido';
    } else if (dni.validity.patternMismatch) {
      errorMessage = `El patrón del DNI no coincide`;    
    } 

    dni.setCustomValidity(errorMessage);
    if (dni.validationMessage !== '') {
        dni.classList.add('fondoinputinvalido');
        addError('inputdni', errorMessage);
    }
}, false);
dni.addEventListener('focusin', (e) => {e.target.classList.add('inputvalidacion');
                                       e.target.classList.remove('fondoinputinvalido');
                                    }, false);
dni.addEventListener('focusout', (e) => {e.target.classList.remove('inputvalidacion');}, false);


                                        
// edad input -------------------------------------------
let edad = form.elements['age'];
edad.addEventListener('invalid', function(e) {
    const edad = e.target;
    let errorMessage = '';

    if (edad.validity.valueMissing) {
      errorMessage = 'Campo requerido';
    } else if (edad.validity.rangeUnderflow) {
      errorMessage = `Mínimo ${edad.max} años`;    
    } else if (edad.validity.rangeOverflow) {
      errorMessage = `Máximo ${edad.max} años`;    
    } 

    edad.setCustomValidity(errorMessage);
    if (edad.validationMessage !== '') {
        edad.classList.add('fondoinputinvalido');
        addError('inputedad', errorMessage);
    }
}, false);
edad.addEventListener('focusin', (e) => {e.target.classList.add('inputvalidacion');
                                       e.target.classList.remove('fondoinputinvalido');
                                    }, false);
edad.addEventListener('focusout', (e) => {e.target.classList.remove('inputvalidacion');}, false);                                        



// genero input -------------------------------------------
let genero = form.elements['genre'];
genero.addEventListener('invalid', function(e) {
    const genero = e.target;
    let errorMessage = '';

    if (genero.validity.valueMissing) {
      errorMessage = 'Campo requerido';
    } 

    genero.setCustomValidity(errorMessage);
    if (genero.validationMessage !== '') {
        genero.classList.add('fondoinputinvalido');
        addError('inputgenero', errorMessage);
    }
}, false);
genero.addEventListener('focusin', (e) => {e.target.classList.add('inputvalidacion');
                                       e.target.classList.remove('fondoinputinvalido');
                                    }, false);
genero.addEventListener('focusout', (e) => {e.target.classList.remove('inputvalidacion');}, false); 



// Formulario submit validación --------------------------------
form.addEventListener('submit', e => {
    removeErrors();
    const radio = document.querySelectorAll('[type="radio"]:checked');
    if (!form.checkValidity()) {
        e.preventDefault();
    } else if (radio.length < 1) {
        alert('Tienes que elegir 1 servicio a contratar');
        e.preventDefault();
    }
}, false);

