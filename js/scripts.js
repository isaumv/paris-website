document.addEventListener('DOMContentLoaded', function () {
    // 1. Get references to the button and the menu list
    const menuToggle = document.querySelector('.paris-menu-toggle');
    const menuList = document.querySelector('.paris-menu-list');

    if (menuToggle && menuList) {
        // 2. Add an event listener to the button
        menuToggle.addEventListener('click', function () {

            // 3. Toggle the 'is-open' class on the menu list
            menuList.classList.toggle('is-open');

            // 4. Update ARIA attributes for accessibility
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
            menuToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }
    const cardButtons= document.querySelectorAll('.card-button')
    console.log(cardButtons)
    cardButtons.forEach(button => {
        button.addEventListener('click', () => {
          
        })
    })
});