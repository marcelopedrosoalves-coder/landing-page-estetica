// FAQ Accordion
document.querySelectorAll('.faq-toggle').forEach(button => {
    button.addEventListener('click', () => {
        const panel = button.nextElementSibling;
        const isOpen = panel.style.display === 'block';
        
        // Fecha todos os outros
        document.querySelectorAll('.faq-panel').forEach(p => p.style.display = 'none');
        
        panel.style.display = isOpen ? 'none' : 'block';
    });
});

// Smooth Scroll (opcional para navegadores antigos)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});