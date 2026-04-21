function drag_and_drop() {
    let foto1 = document.getElementsByClassName('origen')[0];
    let destino1 = document.getElementsByClassName('destino')[0];

    let foto2 = document.getElementsByClassName('origen')[1];
    let destino2 = document.getElementsByClassName('destino')[1];

    let foto3 = document.getElementsByClassName('origen')[2];
    let destino3 = document.getElementsByClassName('destino')[2];

    let foto4 = document.getElementsByClassName('origen')[3];
    let destino4 = document.getElementsByClassName('destino')[3];

    foto1.addEventListener('dragstart', () => {
        destino1.addEventListener('dragover', (ev) => {
            ev.preventDefault();
            destino1.style.backgroundColor = 'rgb(255,100,60)';
        });

        destino1.addEventListener('drop', (ev) => {
            destino1.style.backgroundColor = 'rgb(245,233,30)';
            destino1.innerHTML = '<p>¡Lo has logrado!</p>';
            foto1.classList.add('opaco');

        })
    });


    foto2.addEventListener('dragstart', () => {
        destino2.addEventListener('dragover', (ev) => {
            ev.preventDefault();
            destino2.style.backgroundColor = 'rgb(255,100,60)';
        });

        destino2.addEventListener('drop', (ev) => {
            destino2.style.backgroundColor = 'rgb(245,233,30)';
            destino2.innerHTML = '<p>¡Lo has logrado!</p>';
            foto2.classList.add('opaco');

        })
    });

    foto3.addEventListener('dragstart', () => {
        destino3.addEventListener('dragover', (ev) => {
            ev.preventDefault();
            destino3.style.backgroundColor = 'rgb(255,100,60)';
        });

        destino3.addEventListener('drop', (ev) => {
            destino3.style.backgroundColor = 'rgb(245,233,30)';
            destino3.innerHTML = '<p>¡Lo has logrado!</p>';
            foto3.classList.add('opaco');

        })
    });

    foto4.addEventListener('dragstart', () => {
        destino4.addEventListener('dragover', (ev) => {
            ev.preventDefault();
            destino4.style.backgroundColor = 'rgb(255,100,60)';
        });

        destino4.addEventListener('drop', (ev) => {
            destino4.style.backgroundColor = 'rgb(245,233,30)';
            destino4.innerHTML = '<p>¡Lo has logrado!</p>';
            foto4.classList.add('opaco');

        })
    });



}