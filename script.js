
// ============================================
// FDV - FRACONI, DOMINGUES & VIEIRA
// JavaScript institucional
// Desenvolvido por Henrique Fraconi
// ============================================


// ============================================
// 1. SELEÇÃO DOS ELEMENTOS
// ============================================

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const header = document.querySelector(".header");
const currentYear = document.querySelector("#current-year");


// ============================================
// 2. MENU MOBILE
// ============================================

if (menuToggle && navigation) {

    // Abre e fecha o menu pelo botão
    menuToggle.addEventListener("click", () => {

        const menuAberto = navigation.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(menuAberto)
        );

        menuToggle.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );

    });


    // Fecha o menu ao clicar em um link
    const linksMenu = navigation.querySelectorAll("a");

    linksMenu.forEach((link) => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Abrir menu");

        });

    });


    // Fecha o menu ao clicar fora dele
    document.addEventListener("click", (event) => {

        const clicouNoMenu = navigation.contains(event.target);

        const clicouNoBotao = menuToggle.contains(event.target);

        if (!clicouNoMenu && !clicouNoBotao) {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Abrir menu");

        }

    });


    // Fecha o menu ao pressionar ESC
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Abrir menu");

        }

    });


    // Fecha o menu ao redimensionar para desktop
    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Abrir menu");

        }

    });

}



// ============================================
// 3. ANO AUTOMÁTICO NO RODAPÉ
// ============================================

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}



// ============================================
// 4. EFEITO NO CABEÇALHO AO ROLAR A PÁGINA
// ============================================

if (header) {

    function atualizarCabecalho() {

        if (window.scrollY > 50) {

            header.classList.add("header-scrolled");

        } else {

            header.classList.remove("header-scrolled");

        }

    }

    window.addEventListener("scroll", atualizarCabecalho, {
        passive: true
    });

    // Verifica a posição inicial da página
    atualizarCabecalho();

}



// ============================================
// 5. NAVEGAÇÃO ENTRE AS SEÇÕES
// ============================================

const linksInternos = document.querySelectorAll('a[href^="#"]');

linksInternos.forEach((link) => {

    link.addEventListener("click", (event) => {

        const destino = link.getAttribute("href");

        if (!destino || destino === "#") {
            return;
        }

        const secao = document.querySelector(destino);

        if (secao) {

            event.preventDefault();

            secao.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            // Atualiza o endereço da seção acessada
            history.replaceState(null, "", destino);

        }

    });

});



// ============================================
// 6. IDENTIFICAÇÃO DE CARREGAMENTO
// ============================================

console.log(
    "FDV Advocacia | Site carregado com sucesso!"
);


// ============================================
// FIM DO SCRIPT
// ============================================
