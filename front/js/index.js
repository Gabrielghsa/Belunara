(() => {
    const btnAbrir = document.getElementById('botao_abrir_sidebar');
    const sidebar = document.getElementById('sidebar');
    const btnFechar = document.getElementById('btn-fechar-sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    if (!btnAbrir || !sidebar || !btnFechar) {
        return;
    }

    const BREAKPOINT_DESKTOP = 1024;
    let menuAberto = false;

    function abrirSidebar() {
        if (menuAberto) {
            return;
        }

        menuAberto = true;
        sidebar.classList.add('sidebar-aberto');
        sidebar.setAttribute('aria-hidden', 'false');
        btnAbrir.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-aberto');

        if (overlay) {
            overlay.classList.add('ativo');
            overlay.setAttribute('aria-hidden', 'false');
        }

        requestAnimationFrame(() => {
            btnFechar.focus();
        });
    }

    function fecharSidebar(retornarFoco = false) {
        if (!menuAberto) {
            return;
        }

        menuAberto = false;
        sidebar.classList.remove('sidebar-aberto');
        sidebar.setAttribute('aria-hidden', 'true');
        btnAbrir.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-aberto');

        if (overlay) {
            overlay.classList.remove('ativo');
            overlay.setAttribute('aria-hidden', 'true');
        }

        if (retornarFoco) {
            btnAbrir.focus();
        }
    }

    btnAbrir.addEventListener('click', abrirSidebar);
    btnFechar.addEventListener('click', () => fecharSidebar(true));

    if (overlay) {
        overlay.addEventListener('click', () => fecharSidebar(true));
    }

    // Fecha o menu ao navegar para qualquer âncora interna
    sidebar.querySelectorAll('a[href]').forEach((link) => {
        link.addEventListener('click', () => fecharSidebar(false));
    });

    // Fecha o menu ao pressionar Escape
    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && menuAberto) {
            fecharSidebar(true);
        }
    });

    // Fecha automaticamente caso a janela volte ao modo desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > BREAKPOINT_DESKTOP && menuAberto) {
            fecharSidebar(false);
        }
    });
})();

//switch mode

const iconeTema = document.querySelectorAll('.icone-tema')
const toggle = document.querySelectorAll('.toggle')
const theme = window.localStorage.getItem('theme')

if(theme === 'dark')
    document.body.classList.add('dark')
else
    document.body.classList.remove('dark')


function atualizarIconeTema(){
    const temaEscuro = document.body.classList.contains('dark')
    iconeTema.forEach(icone =>{
        icone.classList.toggle('fa-sun', temaEscuro)
        icone.classList.toggle('fa-moon', !temaEscuro)
    })
}

atualizarIconeTema()

toggle.forEach(botao =>{
    botao.addEventListener('click', ()=>{
        document.body.classList.toggle('dark')
        const temaEscuro = document.body.classList.contains('dark')
        localStorage.setItem('theme', temaEscuro ? 'dark' : 'light')
        atualizarIconeTema()
    })
})



/* toggle.addEventListener('click', ()=>{
    document.body.classList.toggle('dark')
    if(document.body.classList.contains('dark')){
        window.localStorage.setItem('theme', 'dark')
        iconeTema.classList.replace('fa-moon', 'fa-sun')
    }else{
        window.localStorage.setItem('theme', 'light')
        iconeTema.classList.replace('fa-sun', 'fa-moon')
    }

}) */

const parametro = new URLSearchParams(window.location.search)
const nomeServico = parametro.get('servico')
const descricao = document.querySelector('.hero-titulo')
const tituloServico = document.getElementById('titulo-profissionais')
const servicoDescricao = document.getElementById('servico-descricao')
const imgServico = document.getElementById('img-servico')
const imgDetalhesServico = document.getElementById('img-detalhesServico')
if(nomeServico && descricao){
    descricao.textContent = nomeServico
    if(nomeServico == 'Alisamento'){
        tituloServico.textContent = nomeServico
        servicoDescricao.textContent = 'Conquiste fios mais alinhados, disciplinados e com movimento natural. Um tratamento pensado para reduzir o volume e proporcionar praticidade ao seu dia a dia.'
        imgDetalhesServico.src = "front/imgs/alisado.jpg"
    }
    if(nomeServico === 'Cachos'){
        tituloServico.textContent = nomeServico
        servicoDescricao.textContent = 'Valorize a beleza natural dos seus cachos! Uma finalização especial para definir, dar movimento e realçar a textura dos fios.'
        imgDetalhesServico.src = "front/imgs/cachos.jpg"
    }
    if(nomeServico === 'Escova'){
        tituloServico.textContent = nomeServico
        servicoDescricao.textContent = 'Cabelos alinhados, macios e com aquele acabamento impecável. Uma escova feita para proporcionar leveza, brilho e movimento aos fios.'
        imgDetalhesServico.src = "front/imgs/escova.jpg"
    }
    if(nomeServico === 'Hidratação'){
        tituloServico.textContent = nomeServico
        servicoDescricao.textContent = 'Devolva a vitalidade aos seus cabelos! Um cuidado especial para repor a umidade dos fios, melhorar a maciez e proporcionar mais brilho.'
        imgDetalhesServico.src = "front/imgs/hidratacao.jpg"
    }
    if(nomeServico === 'Design de Sombrancelha'){
        tituloServico.textContent = nomeServico
        servicoDescricao.textContent = 'Realce sua expressão com sobrancelhas harmoniosas e bem definidas. Um design pensado para valorizar seus traços e respeitar o formato natural do seu rosto.'
        imgDetalhesServico.src = "front/imgs/sobrancelha.jpg"
    }
    if(nomeServico === 'Ritual Belunara'){
        tituloServico.textContent = nomeServico
        servicoDescricao.textContent = 'Uma experiência completa de cuidado e beleza! Combine hidratação, escova e finalização em um único atendimento para deixar seus cabelos macios, brilhantes e com um visual renovado.'
        imgDetalhesServico.src = "front/imgs/banner-temp.jpg"
    }

}
   


/* const popup = document.getElementById('popup_agendamento')
const btnAgendar = document.getElementById('btn_agendamento')
const btnVoltar = document.getElementById('btn_voltar')

function abrirPopup(){
    popup.hidden = false;
    document.body.classList.add('popup_ativo')
}

function fecharPopup(){
    popup.hidden = true;
    document.body.classList.remove('popup_ativo')
}

if(btnAgendar && popup)
    btnAgendar.addEventListener('click', abrirPopup);
if(btnVoltar && popup)
    btnVoltar.addEventListener('click', fecharPopup); */


/* const popup = document.getElementById('popup_agendamento');
const btnVoltar = document.getElementById('btn_voltar');

function abrirPopup() {
    popup.hidden = false;
    document.body.classList.add('popup_ativo');
}

function fecharPopup() {
    popup.hidden = true;
    document.body.classList.remove('popup_ativo');

    history.replaceState(null, '', window.location.pathname);
}

// Verifica se veio da página de serviço
if (popup && window.location.hash === '#popup_agendamento') {
    
    abrirPopup();
}

// Fechar popup
if (btnVoltar) {
    btnVoltar.addEventListener('click', fecharPopup);
} */

const popup = document.getElementById('popup_agendamento');
const btnAgendar = document.getElementById('btn_agendamento');
const btnVoltar = document.getElementById('btn_voltar');
const bntBannerServico = document.getElementById('banner-agendar')

function abrirPopup() {
    popup.hidden = false;
    document.body.classList.add('popup_ativo');
}

function fecharPopup() {
    popup.hidden = true;
    document.body.classList.remove('popup_ativo');
}

if (btnAgendar || bntBannerServico && popup) {
    btnAgendar.addEventListener('click', abrirPopup);
    bntBannerServico.addEventListener('click', abrirPopup);
}

if (btnVoltar || bntBannerServico && popup) {
    btnVoltar.addEventListener('click', fecharPopup);
    bntBannerServico.addEventListener('click', fecharPopup);
}