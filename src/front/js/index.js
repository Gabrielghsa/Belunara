/**
 * Belunara — Comportamento da Sidebar Responsiva
 * Gerencia abertura, fechamento, acessibilidade (ARIA + foco) e eventos de teclado.
 */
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

    function fecharSidebar(retornarFoco = true) {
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

const iconeTema = document.getElementById('icone-tema')
const toggle = document.getElementById('toggle')
const theme = window.localStorage.getItem('theme')

if(theme === 'dark'){
    document.body.classList.add('dark')
    iconeTema.classList.replace('fa-moon', 'fa-sun')
}

toggle.addEventListener('click', ()=>{
    document.body.classList.toggle('dark')
    if(document.body.classList.contains('dark')){
        window.localStorage.setItem('theme', 'dark')
        iconeTema.classList.replace('fa-moon', 'fa-sun')
    }else{
        window.localStorage.setItem('theme', 'light')
        iconeTema.classList.replace('fa-sun', 'fa-moon')
    }

})


