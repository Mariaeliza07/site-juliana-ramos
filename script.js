const botao = document.querySelector('.menu-botao');
const menu = document.querySelector('nav ul');
const filtros = document.querySelectorAll('.filtro');
const fotos = document.querySelectorAll('.galeria-grade img');
const fotoAntes = document.querySelector('.foto-antes');
const controle = document.querySelector('.antes-depois-controle');
const linha = document.querySelector('.antes-depois-linha');
botao.addEventListener('click', () => {
    menu.classList.toggle('aberto');
});

filtros.forEach((botao) => {
    botao.addEventListener('click', () => {
        filtros.forEach((b) => b.classList.remove('ativo')); 
        botao.classList.add('ativo');
            const filtro = botao.dataset.filtro;
            fotos.forEach((foto) => {
                if (filtro === 'todos' || foto.dataset.categoria === filtro) {
                    foto.classList.remove('escondido');
                } else {
                    foto.classList.add('escondido');
                }

            });
       
        });
    });

controle.addEventListener('input', () => {
    const corte = 100 - controle.value;
        fotoAntes.style.clipPath = 'inset(0 ' + corte + '% 0 0)';
            linha.style.left = controle.value + '%';
            });


