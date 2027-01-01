console.clear();

const { gsap } = window;

const cursorOuter = document.querySelector(".cursor--large");
const cursorInner = document.querySelector(".cursor--small");
let isStuck = false;
let mouse = {
	x: -100,
	y: -100,
};

// Just in case you need to scroll
let scrollHeight = 0;
window.addEventListener('scroll', function(e) {
	scrollHeight = window.scrollY
})

let cursorOuterOriginalState = {
	width: cursorOuter.getBoundingClientRect().width,
	height: cursorOuter.getBoundingClientRect().height,
};
const buttons = document.querySelectorAll(".cursoragranda");


buttons.forEach((button) => {
	button.addEventListener("pointerenter", handleMouseEnter, false);
	button.addEventListener("pointerleave", handleMouseLeave, false);
});

document.body.addEventListener("pointermove", updateCursorPosition);
document.body.addEventListener("pointerdown", () => {
	gsap.to(cursorInner, 0.15, {
		scale: 2,
	});
});
document.body.addEventListener("pointerup", () => {
	gsap.to(cursorInner, 0.15, {
		scale: 1,
	});
});

function updateCursorPosition(e) {
	mouse.x = e.pageX;
	mouse.y = e.pageY;
}

function updateCursor() {
	gsap.set(cursorInner, {
		x: mouse.x,
		y: mouse.y,
	});

	if (!isStuck) {
		gsap.to(cursorOuter, {
			duration: 0.15,
			x: mouse.x - cursorOuterOriginalState.width/2,
			y: mouse.y - cursorOuterOriginalState.height/2,
		});
	}

	requestAnimationFrame(updateCursor);
}

updateCursor();

function handleMouseEnter(e) {
	// Si el dispositivo no tiene ratón, no ejecutar
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
		// - (hover: hover): comprueba si el dispositivo permite pasar el ratón por encima de un elemento.
		// - (pointer: fine): comprueba si tiene un puntero preciso, como un ratón.
        return;
    }
	isStuck = true;
	const targetBox = e.currentTarget.getBoundingClientRect();
	let atributesBox = e.currentTarget.style;
	gsap.to(cursorOuter, 0.5, {
		x: targetBox.left, 
		y: targetBox.top + scrollHeight,
		width: targetBox.width,
		height: targetBox.height,
		borderRadius: 0,
		borderColor: "white",
		// backgroundColor: "rgba(255, 255, 255, 0.1)",
	});
}

function handleMouseLeave(e) {
	isStuck = false;
	gsap.to(cursorOuter, 0.5, {
		width: cursorOuterOriginalState.width,
		height: cursorOuterOriginalState.width,
		borderColor: "var(--primarycolor)",
		borderRadius: "50%",
		backgroundColor: "transparent",
	});
}
