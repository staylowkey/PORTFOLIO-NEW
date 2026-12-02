const themeToggle = document.querySelector('#theme-toggle');

themeToggle.addEventListener('mouseenter', () => {
    document.body.classList.toggle('dark');
});

themeToggle.addEventListener('mouseleave', () => {
    document.body.classList.toggle('dark');
});