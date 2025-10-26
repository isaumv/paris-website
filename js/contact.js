document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.paris-menu-toggle');
    const menuList = document.getElementById('paris-menu-mobile-list');

    if (menuToggle && menuList) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
            
            // Alternar el estado
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            menuList.classList.toggle('is-open');

            // Alternar la clase en el body para evitar scroll de fondo si el menú está fijo
            document.body.classList.toggle('no-scroll');
        });
        
        // Opcional: Cerrar menú al hacer clic en un enlace (para mejor UX móvil)
        menuList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.setAttribute('aria-expanded', 'false');
                menuList.classList.remove('is-open');
                document.body.classList.remove('no-scroll');
            });
        });
    }
});
