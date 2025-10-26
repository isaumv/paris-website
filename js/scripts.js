const products = [
    { id: 1, category: "Cafés Calientes", name: "Espresso Simple", description: "Shot concentrado, intenso y aromático.", price: 9.00, img: "imagenes/expresso.png" },
    { id: 2, category: "Cafés Calientes", name: "Americano", description: "Espresso diluido con agua caliente, suave y tradicional.", price: 8.50, img: "imagenes/cafe-americano.png" },
    { id: 3, category: "Cafés Calientes", name: "Cappuccino", description: "Partes iguales de espresso, leche al vapor y rica espuma de leche.", price: 18.00, img: "imagenes/cafe-capuccino.png" },
    { id: 4, category: "Cafés Calientes", name: "Café Australiano", description: "Shot de espresso con un poco de leche.", price: 11.60, img: "imagenes/cafe-australiano.jpg" },

    { id: 5, category: "Bebidas Frías y Especiales", name: "Matcha Latte Frío", description: "Concentrado de matcha, infusionado en frío con leche por 18 horas.", price: 16.00, img: "imagenes/bebida-matcha.png" },
    { id: 6, category: "Bebidas Frías y Especiales", name: "Moccachino", description: "Mezcla de café, leche, fudge y crema batida.", price: 18.00, img: "imagenes/cafe-mocha.png" },
    { id: 7, category: "Bebidas Frías y Especiales", name: "Affogato", description: "Helado de vainilla cubierto con un shot caliente de espresso.", price: 16.00, img: "imagenes/cafe-afogatto.png" },

    { id: 8, category: "Postres de la Casa", name: "Tarta de Queso c/ Frutos Rojos", description: "Delicada tarta de queso, cubierta con salsa casera de fresas y arándanos.", price: 12.50, img: "imagenes/tartadequeso.png" },
    { id: 9, category: "Postres de la Casa", name: "Croissant de Almendra", description: "Clásico croissant hojaldrado con relleno y topping de almendras tostadas.", price: 7.75, img: "imagenes/croissantdealmendras.png" },
    { id: 10, category: "Postres de la Casa", name: "Macarons Surtidos (6)", description: "Caja de 6 macarons con sabores variados y colores vibrantes.", price: 12.00, img: "imagenes/macarons.png" }
];


const getCart = () => JSON.parse(localStorage.getItem('cart')) || [];
const saveCart = (cart) => localStorage.setItem('cart', JSON.stringify(cart));

const cartCountElement = document.querySelector('.container-user .content-shopping-cart .number');

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = `(${totalItems})`;
}

function addToCart(productId) {
    const cart = getCart();
    const product = products.find(p => p.id === productId);

    if (product) {
        const cartItem = cart.find(item => item.id === productId);

        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        saveCart(cart);
        updateCartCount();
        renderCartBottomSheet();
    }
}

function createCardHTML(product) {
    return `
        <div class="menu-card animate__animated animate__fadeInUp">
            <div class="card-header">
                <img src="${product.img}" alt="${product.name}" class="card-img">
                <h3 class="card-title">${product.name}</h3>
            </div>
            <p class="card-description">${product.description}</p>
            <div class="card-footer">
                <span class="card-price">s/${product.price.toFixed(2)}</span>
                <button class="card-button" data-product-id="${product.id}">
                    Agregar <i class="fa-solid fa-basket-shopping"></i>
                </button>
            </div>
        </div>
    `;
}

function renderMenu(productList = products) {
    const container = document.getElementById('dynamic-menu-content');
    if (!container) return;

    if (productList.length === 0) {
        container.innerHTML = '<h2 class="menu-category-title" style="text-align:center; padding: 50px 0;">No se encontraron productos que coincidan con su búsqueda.</h2>';
        return;
    }

    const groupedProducts = productList.reduce((acc, product) => {
        acc[product.category] = acc[product.category] || [];
        acc[product.category].push(product);
        return acc;
    }, {});

    let htmlContent = '';

    for (const category in groupedProducts) {
        htmlContent += `<h2 class="menu-category-title">${category}</h2>`;
        htmlContent += `<div class="card-grid">`;

        groupedProducts[category].forEach(product => {
            htmlContent += createCardHTML(product);
        });

        htmlContent += `</div>`;
    }

    container.innerHTML = htmlContent;

    document.querySelectorAll('.card-button').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.currentTarget.getAttribute('data-product-id'));
            addToCart(productId);
        });
    });
}

function filterMenu() {
    // Busca el input de búsqueda dentro del formulario de escritorio
    const searchInput = document.querySelector('.paris-menu-desktop-content .paris-menu-search-form input[type="search"]');
    if (!searchInput) return; 
    
    const searchTerm = searchInput.value.toLowerCase();
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );

    renderMenu(filteredProducts);
}


const cartModal = document.createElement('div');
cartModal.id = 'cart-bottom-sheet';
cartModal.innerHTML = `
    <div class="cart-content">
        <button class="close-btn"><i class="fa-solid fa-xmark"></i></button>
        <h3>🛒 Tu Pedido</h3>
        <div id="cart-items-list">
            <p>El carrito está vacío.</p>
        </div>
        <div class="cart-summary">
            <p>Total: <span id="cart-total-price">s/0.00</span></p>
            <a href="cart.html" id="checkout-btn" class="checkout-button">Ir a Pagar</a>
        </div>
    </div>
    <div class="cart-backdrop"></div>
`;
document.body.appendChild(cartModal);

const sheetStyle = document.createElement('style');
sheetStyle.innerHTML = `
    #cart-bottom-sheet {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column-reverse;
        pointer-events: none;
        z-index: 2000;
        visibility: hidden;
        opacity: 0;
        transition: visibility 0.3s, opacity 0.3s;
    }
    #cart-bottom-sheet.is-open {
        pointer-events: all;
        visibility: visible;
        opacity: 1;
    }
    .cart-backdrop {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
    }
    .cart-content {
        position: relative;
        background: white;
        width: 100%;
        max-height: 80%;
        overflow-y: auto;
        padding: 20px;
        box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
        transform: translateY(100%);
        transition: transform 0.3s ease-out;
        z-index: 2001;
    }
    #cart-bottom-sheet.is-open .cart-content {
        transform: translateY(0);
    }
    .close-btn { 
        background: none; 
        border: none; 
        font-size: 2rem; 
        position: absolute; 
        top: 10px; 
        right: 10px; 
        cursor: pointer; 
        color: #4b382d;
    }
    .cart-item { 
        display: flex; 
        justify-content: space-between; 
        align-items: center; 
        padding: 10px 0; 
        border-bottom: 1px dashed #eee; 
    }
    .cart-item-info { flex-grow: 1; }
    .cart-item-info p { margin: 0; font-size: 1.4rem; }
    .cart-item-price { font-weight: bold; font-size: 1.4rem; color: #a3724f;}
    .cart-summary { margin-top: 20px; padding-top: 10px; border-top: 2px solid #ccc; text-align: right; }
    .checkout-button { 
        display: block; 
        text-align: center; 
        background-color: #4b382d;
        color: white; 
        padding: 10px; 
        margin-top: 10px; 
        text-decoration: none;
        border-radius: 5px;
        font-size: 1.6rem;
    }
    #checkout-btn[disabled] {
        background-color: #ccc;
        cursor: not-allowed;
        pointer-events: none;
    }
`;
document.head.appendChild(sheetStyle);


function renderCartItems(cart) {
    const listContainer = document.getElementById('cart-items-list');
    const totalElement = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    let total = 0;

    if (!listContainer) return;

    if (cart.length === 0) {
        listContainer.innerHTML = '<p>El carrito está vacío.</p>';
        totalElement.textContent = 's/0.00';
        checkoutBtn.setAttribute('disabled', 'true');
        return;
    }

    checkoutBtn.removeAttribute('disabled');

    let itemsHTML = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemsHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <p>${item.name}</p>
                    <p style="color:#666; font-size:1.2rem;">${item.quantity} x s/${item.price.toFixed(2)}</p>
                </div>
                <span class="cart-item-price">s/${itemTotal.toFixed(2)}</span>
            </div>
        `;
    });

    listContainer.innerHTML = itemsHTML;
    totalElement.textContent = `s/${total.toFixed(2)}`;
}

function renderCartBottomSheet() {
    renderCartItems(getCart());
}

const cartIcon = document.querySelector('.container-user .fa-basket-shopping');
const closeBtn = cartModal.querySelector('.close-btn');
const backdrop = cartModal.querySelector('.cart-backdrop');

function toggleCart(open) {
    if (open) {
        cartModal.classList.add('is-open');
        renderCartBottomSheet();
    } else {
        cartModal.classList.remove('is-open');
    }
}

if(cartIcon) cartIcon.addEventListener('click', () => toggleCart(true));
if(closeBtn) closeBtn.addEventListener('click', () => toggleCart(false));
if(backdrop) backdrop.addEventListener('click', () => toggleCart(false));


document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.paris-menu-toggle');
    // Selector actualizado para el menú móvil
    const menuList = document.querySelector('#paris-menu-mobile-list');

    // Lógica del menú hamburguesa
    if (menuToggle && menuList) {
        menuToggle.addEventListener('click', function () {
            menuList.classList.toggle('is-open');
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
            menuToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }

    if (document.querySelector('#dynamic-menu-content')) {
        renderMenu();
        updateCartCount();
        
        // Lógica del buscador de escritorio
        const searchInput = document.querySelector('.paris-menu-search-form input[type="search"]');
        if (searchInput) {
            searchInput.addEventListener('input', filterMenu);
            
            // Prevenir el envío del formulario al presionar Enter
            const searchForm = document.querySelector('.paris-menu-search-form');
            if (searchForm) {
                searchForm.addEventListener('submit', (e) => e.preventDefault());
            }
        }
    }
});