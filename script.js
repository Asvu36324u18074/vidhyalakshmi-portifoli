// Example: Simple script to add a class on scroll for animation (requires CSS for animation)
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
            section.classList.add('fade-in'); // Add this class to your CSS for animation
        }
    });
});