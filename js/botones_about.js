                    let cursorfuera = document.querySelector(".cursor--large");
                    let cursordentro = document.querySelector(".cursor--small");
                    let indexs = document.querySelectorAll('.index-titles');
                    let minis = document.querySelectorAll('.minis');
                    let colormini;
                    indexs.forEach(index => {
                        let borderInicial = index.style.borderRadius;
                        let colorInicial = index.style.background;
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
                                                                     })
                                                                     e.target.style.borderRadius = '0'; 
                                                                     e.target.style.background = colorInicial;
                                                                     let border = e.target.style.border;
                                                                     cursordentro.style.background = `var(--colortext1)`;
                                                                     cursorfuera.style.border = `1px solid var(--darkercolor)`;
                                                                    }, false);
                        index.addEventListener('pointerleave', e => {
                                                                     minis.forEach(mini => {
                                                                        mini.classList.remove('mini-gris');
                                                                    });
                                                                    indexs.forEach(i => {
                                                                        i.children[1].classList.remove('gris');
                                                                     })
                                                                     e.target.children[0].style.background = colormini;
                                                                     e.target.style.borderRadius = borderInicial; 
                                                                     e.target.style.background = 'var(--darkcolor)';
                                                                     cursordentro.style.background = `var(--secondarycolor)`;
                                                                     cursorfuera.style.border = `1px solid var(--primarycolor)`;
                                                                    }, false);

                    });

                    
         