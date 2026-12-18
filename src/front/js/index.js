const btnSidebar = document.getElementById('botao_abrir_sidebar')
const sideBar = document.getElementById('sidebar')
const btnFecharSidebar = document.getElementById('btn-fechar-sidebar')

btnSidebar.addEventListener('click', () => {
    console.log('Botão clicado!')
    console.log(sideBar.classList)
    sideBar.classList.add('sidebar-aberto')
    btnSidebar.setAttribute('aria-expanded', 'true')
})

btnFecharSidebar.addEventListener('click', () => {
    sideBar.classList.remove('sidebar-aberto')
    btnSidebar.setAttribute('aria-expanded', 'false')
})


/* const frases = [ "AGENDE SEU HORÁRIO AGORA MESMO - BELUNARA - ONDE A BELEZA SE TRANSFORMA", "AGENDE SEU HORÁRIO AGORA MESMO - BELUNARA - ONDE A BELEZA SE TRANSFORMA"]
const texto = document.getElementById('texto-carrosel')
const carroselText = document.getElementById('carrosel')
let indice = 0;

function renderizar() {
    texto.textContent = frases[indice]
}

function carrosel() {
    indice = (indice + 1);
    if (indice === frases.length)
        indice = 0;
    renderizar();
}

let timer = setInterval(carrosel, 1000)
carroselText.addEventListener('mouseenter', () => clearInterval(timer))
carroselText.addEventListener('mouseleave', () => {
    timer = setInterval(carrosel, 1000)
})
renderizar() */

