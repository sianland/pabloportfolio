gsap.registerPlugin(ScrollTrigger);

gsap.to(".about-me-title-line", {
    x: 25,
    y: 25,
    duration: 3,
    scrollTrigger: {
        trigger: ".titlebig",
        start: "top 80%",
        end: "top 30%",
        scrub: true,
        toogleActions: "restart none none none",
        // markers: {
        //     startColor: "purple",
        //     endColor: "red",
        //     fontSize: "1em",
        // }
    }
})

gsap.set(".about-me-buttons", {opacity: 0});
gsap.to(".about-me-buttons", {
    opacity: 1,
    duration: 3,
    scrollTrigger: {
        trigger: ".titlebig",
        start: "top 80%",
        end: "top 30%",
        // scrub: true,
        // toogleActions: "restart none none none",
        // markers: {
        //     startColor: "purple",
        //     endColor: "red",
        //     fontSize: "1em",
        // }
    }
})

gsap.set(".logouser", {y: -150, });
gsap.to(".logouser", {
    y: 0,
    duration: 3,
    scrollTrigger: {
        trigger: ".titlebig",
        start: "top 90%",
        end: "top 40%",
        scrub: true,
        toogleActions: "restart none none none",
        // markers: {
        //     startColor: "purple",
        //     endColor: "red",
        //     fontSize: "1em",
        // }
    }
})

gsap.set(".scrollabout", {opacity: 0, y: 80, });
gsap.to(".scrollabout", {
    opacity: 1,
    y: -15,
    duration: 3,
    scrollTrigger: {
        trigger: ".titlebig",
        start: "top 90%",
        end: "top 60%",
        scrub: true,
        toogleActions: "restart none none none",
        // markers: {
        //     startColor: "purple",
        //     endColor: "red",
        //     fontSize: "1em",
        // }
    }
})

gsap.set(".scrollparrafo", { 
    opacity: 0, 
    x: 300, 
});
gsap.to(".scrollparrafo", {
    x: 0,
    opacity: 1,
    duration: 3,
    scrollTrigger: {
        trigger: ".scrollparrafo",
        start: "top 90%",
        end: "top 10%",
        scrub: true,
        toogleActions: "restart none none none",
        // markers: {
        //     startColor: "purple",
        //     endColor: "red",
        //     fontSize: "1em",
        // }
    }
})

gsap.fromTo(".index-profile", {opacity: 0}, {opacity: 1, duration: 2});
gsap.fromTo(".index-profile", {x: -50}, {x: 0, duration: 2});
gsap.fromTo(".imagenportada", {x: 50}, {x: 0, duration: 2});
gsap.fromTo('#index-menu', {filter: "grayscale(100%)", y: -100}, {filter: "grayscale(0%)",y: 0, duration: 1})


gsap.set("#portfolio-title-text", {opacity: 0, x: -500, duration: 2});
gsap.to("#portfolio-title-text", {
    opacity: 1,
    x: 0,
    duration: 3,
    scrollTrigger: {
        trigger: "#portfolio-title-text",
        start: "top 90%",
        end: "top 50%",
        scrub: true,
        toogleActions: "restart none none none",
        // markers: {
        //     startColor: "purple",
        //     endColor: "red",
        //     fontSize: "1em",
        // }
    }
})
gsap.set("#linea", {opacity: 0, x: 500, duration: 2});
gsap.to("#linea", {
    opacity: 1,
    x: 0,
    duration: 3,
    scrollTrigger: {
        trigger: "#linea",
        start: "top 90%",
        end: "top 50%",
        scrub: true,
        toogleActions: "restart none none none",
        // markers: {
        //     startColor: "purple",
        //     endColor: "red",
        //     fontSize: "1em",
        // }
    }
})


gsap.fromTo("#tabla", {opacity: 0}, {opacity: 1, duration: 2});
gsap.fromTo("#tabla", {x: -50}, {x: 0, duration: 2});



