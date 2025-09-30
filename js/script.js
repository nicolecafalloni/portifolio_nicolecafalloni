// ===================================
// 1. Rolagem Suave e Destaque no Menu
// ===================================

const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll(".content-section, #hero");

// Rolagem suave
navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        const target = document.getElementById(targetId);

        // A margem de 80px é para compensar o header fixo
        window.scrollTo({
            top: target.offsetTop - 80, 
            behavior: "smooth"
        });
    });
});

// Destaque no menu conforme rolagem (Active Link)
window.addEventListener("scroll", () => {
    let current = "hero"; // Define a primeira seção como padrão

    sections.forEach(section => {
        // Ponto de detecção ligeiramente abaixo do topo da seção
        const sectionTop = section.offsetTop - 100;
        
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// ===================================
// 2. Efeito de Digitação (Typewriter Effect)
// ===================================

const typingTextElement = document.getElementById("typing-text");
const roles = ["Front-End", "React", "Acessível", "Performática"]; // Palavras que irão se alternar
let roleIndex = 0;
let charIndex = 0;

function type() {
    const currentRole = roles[roleIndex];
    if (charIndex < currentRole.length) {
        typingTextElement.textContent += currentRole.charAt(charIndex);
        charIndex++;
        setTimeout(type, 100); // Velocidade de digitação
    } else {
        setTimeout(erase, 1500); // Espera antes de apagar
    }
}

function erase() {
    const currentRole = roles[roleIndex];
    if (charIndex > 0) {
        typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50); // Velocidade de apagar
    } else {
        roleIndex = (roleIndex + 1) % roles.length; // Próxima palavra
        setTimeout(type, 500); // Espera antes de digitar
    }
}

// Inicia o efeito
document.addEventListener("DOMContentLoaded", () => {
    typingTextElement.textContent = ""; // Garante que começa vazio
    type();
});


// ===================================
// 3. Alternância de Tema Claro/Escuro (Dark Mode)
// ===================================

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
const icon = themeToggle.querySelector("i");

// Verifica a preferência do usuário ou o que foi salvo
const isDarkMode = localStorage.getItem("darkMode") === "true";

// Aplica o tema inicial
if (isDarkMode) {
    body.classList.add("dark-mode");
    icon.className = "fas fa-sun"; // Ícone de sol
} else {
    icon.className = "fas fa-moon"; // Ícone de lua
}

// Listener para o botão de alternância
themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    
    const isNowDarkMode = body.classList.contains("dark-mode");
    
    // Salva a preferência no localStorage
    localStorage.setItem("darkMode", isNowDarkMode);
    
    // Altera o ícone
    if (isNowDarkMode) {
        icon.className = "fas fa-sun";
    } else {
        icon.className = "fas fa-moon";
    }
});