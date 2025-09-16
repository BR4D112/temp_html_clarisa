document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    const isSubdirectory = path.includes('/homeDashboard/') || path.includes('/login/') || path.includes('/signup/') || path.includes('/my_profile_referent/');
    const prefix = isSubdirectory ? '../' : './';

    // --- Navigation for pages with top-menu ---
    const navButtons = document.querySelectorAll('.mis-referidos .boton, .mis-referidos .boton2');
    const logoutButton = document.querySelector('.log-out');
    const loginButton = document.querySelector('.sign-in-form .buttons');

    if (navButtons.length > 0) {
        navButtons.forEach(button => {
            button.style.cursor = 'pointer';
            button.addEventListener('click', () => {
                const buttonText = button.textContent.trim();
                switch (buttonText) {
                    case 'Inicio':
                    case 'Mis referidos':
                        window.location.href = `${prefix}homeDashboard/index.html`;
                        break;
                    case 'Mi perfil':
                        window.location.href = `${prefix}my_profile_referent/index.html`;
                        break;
                }
            });
        });
    }

    if (logoutButton) {
        logoutButton.style.cursor = 'pointer';
        logoutButton.addEventListener('click', () => {
            window.location.href = `${prefix}login/index.html`;
        });
    }

    if(loginButton){
        loginButton.style.cursor = 'pointer';
        loginButton.addEventListener('click', () => {
            window.location.href = `../homeDashboard/index.html`;
        });
    }

    // --- Navigation for login/signup pages ---
    const authLink = document.querySelector('.link .log-in');
    if (authLink) {
        authLink.style.cursor = 'pointer';
        authLink.addEventListener('click', () => {
            const linkText = authLink.textContent.trim();
            if (linkText === 'Registrate aquí') {
                window.location.href = `${prefix}signup/index.html`;
            } else if (linkText === 'Inicia sesión') {
                window.location.href = `${prefix}login/index.html`;
            }
        });
    }
});
