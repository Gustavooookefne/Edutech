// Espera a página carregar completamente
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.querySelector('#theme-toggle');
    const htmlElement = document.documentElement;

    // 1. Aplica o tema salvo assim que a página abre
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        htmlElement.classList.add('dark');
        if (themeToggle) themeToggle.innerText = '☀️';
    }

    // 2. Verifica se o botão existe na página atual (evita erros no console)
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            // Alterna a classe dark
            htmlElement.classList.toggle('dark');
            
            const isDark = htmlElement.classList.contains('dark');
            
            // Troca o ícone (Sol ou Lua)
            themeToggle.innerText = isDark ? '☀️' : '🌙';
            
            // Salva a preferência para as outras páginas lerem
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
});