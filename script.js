(function() {
    'use strict';
    
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    function setTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            toggleBtn.textContent = '☀️';  
        } else {
            document.body.classList.remove('dark-theme');
            toggleBtn.textContent = '🌙'; 
        }

        localStorage.setItem('theme', theme);
    }


    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {

        setTheme('dark');
    } else {

        setTheme('light');
    }

    toggleBtn.addEventListener('click', function() {
        const currentIsDark = document.body.classList.contains('dark-theme');
        setTheme(currentIsDark ? 'light' : 'dark');
    });

    if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', function(e) {
            if (!localStorage.getItem('theme')) {
                setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

})();