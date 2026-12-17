const btnSidebar = document.getElementById('botao_abrir_sidebar')
const sideBar = document.getElementById('sidebar')
const btnFecharSidebar = document.getElementById('btn-fechar-sidebar')

btnSidebar.addEventListener('click', ()=>{
    console.log('Botão clicado!')
    console.log(sideBar.classList)
    sideBar.classList.add('sidebar-aberto')
    btnSidebar.setAttribute('aria-expanded', 'true')
})

btnFecharSidebar.addEventListener('click', ()=>{
    sideBar.classList.remove('sidebar-aberto')
    btnSidebar.setAttribute('aria-expanded', 'false')
})