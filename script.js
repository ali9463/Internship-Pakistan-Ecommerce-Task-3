document.addEventListener('DOMContentLoaded', () => {

    
    const products = [
        { id: 1, name: 'Wireless Headphones', price: 59.99, image: '/images/head1.jpeg', description: 'Experience crystal clear audio with these comfortable wireless headphones. Featuring noise cancellation and a long-lasting battery.', rating: 4.5, category: 'Electronics' },
        { id: 2, name: 'Smartwatch Pro X', price: 129.99, image: '/images/head2.jpeg', description: 'Stay connected and track your fitness with the Smartwatch Pro X. It has a waterproof design and a 7-day battery life.', rating: 4.8, category: 'Electronics' },
        { id: 3, name: 'Portable Speaker', price: 39.99, image: '/images/head3.jpeg', description: 'A compact and powerful portable speaker perfect for your adventures. Delivers rich, full sound with deep bass.', rating: 4.2, category: 'Electronics' },
        { id: 4, name: 'Digital Camera', price: 299.99, image: '/images/watch1.jpeg', description: 'Capture life\'s moments in stunning detail with this easy-to-use digital camera. Great for beginners and hobbyists.', rating: 4.6, category: 'Electronics' },
        { id: 5, name: 'Laptop Backpack', price: 49.99, image: '/images/watch2.jpeg', description: 'A sleek and durable backpack to protect your laptop and other essentials. Comes with multiple compartments.', rating: 4.7, category: 'Accessories' },
        { id: 6, name: 'Gaming Mouse', price: 79.99, image: '/images/watch3.jpeg', description: 'Achieve precision and speed with this ergonomic gaming mouse. Customizable RGB lighting and programmable buttons.', rating: 4.9, category: 'Electronics' },
        { id: 7, name: 'Men\'s T-Shirt', price: 19.99, image: '/images/sp1.jpeg', description: 'A classic and comfortable T-shirt made from 100% premium cotton. Available in various colors.', rating: 4.0, category: 'Clothing' },
        { id: 8, name: 'Women\'s Jeans', price: 34.99, image: '/images/sp2.jpeg', description: 'Stylish and form-fitting jeans for women. Made with stretch denim for a perfect fit and all-day comfort.', rating: 4.3, category: 'Clothing' },
        { id: 9, name: 'Sunglasses', price: 24.99, image: '/images/sp3.jpeg', description: 'Protect your eyes with these stylish UV-protected sunglasses. Lightweight and durable frame.', rating: 4.1, category: 'Accessories' },
        { id: 10, name: 'Leather Wallet', price: 29.99, image: '/images/sp2.jpeg', description: 'A slim and elegant leather wallet with multiple card slots and a dedicated coin pouch.', rating: 4.5, category: 'Accessories' },
        { id: 11, name: 'Stainless Steel Water Bottle', price: 15.99, image: '/images/head1.jpeg', description: 'Stay hydrated on the go with this insulated stainless steel water bottle. Keeps drinks cold for 24 hours.', rating: 4.6, category: 'Accessories' },
        { id: 12, name: 'Hoodie', price: 45.99, image: '/images/head1.jpeg', description: 'A cozy and warm hoodie perfect for chilly evenings. Features a kangaroo pocket and adjustable hood.', rating: 4.4, category: 'Clothing' },
    ];

    
    const productList = document.getElementById('product-list');
    const sortBy = document.getElementById('sort-by');

    function renderProducts(prods) {
        if (!productList) return;
        productList.innerHTML = '';
        prods.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <a href="product.html?id=${product.id}"><img src="${product.image}" alt="${product.name}"></a>
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="btn add-to-cart" data-id="${product.id}">Add to Cart</button>
            `;
            productList.appendChild(productCard);
        });

        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                addToCart(productId);
                alert(`${products.find(p => p.id === productId).name} added to cart!`);
            });
        });
    }

    function sortProducts() {
        const sortedProducts = [...products];
        const sortValue = sortBy.value;

        if (sortValue === 'price-asc') {
            sortedProducts.sort((a, b) => a.price - b.price);
        } else if (sortValue === 'price-desc') {
            sortedProducts.sort((a, b) => b.price - a.price);
        }
        renderProducts(sortedProducts);
    }

    if (sortBy) {
        sortBy.addEventListener('change', sortProducts);
        renderProducts(products); 
    }

    
    const productDetailsContainer = document.getElementById('product-details-container');
    if (productDetailsContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = products.find(p => p.id === productId);

        if (product) {
            productDetailsContainer.innerHTML = `
                <div class="product-details">
                    <div class="product-details-gallery">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-details-info">
                        <h2>${product.name}</h2>
                        <p class="price">$${product.price.toFixed(2)}</p>
                        <p>Rating: ${product.rating} / 5</p>
                        <p>${product.description}</p>
                        <div class="quantity-selector">
                            <button id="decrease-qty">-</button>
                            <input type="text" id="quantity" value="1" readonly>
                            <button id="increase-qty">+</button>
                        </div>
                        <button class="btn" id="add-to-cart-btn">Add to Cart</button>
                    </div>
                </div>
            `;

            const quantityInput = document.getElementById('quantity');
            const decreaseBtn = document.getElementById('decrease-qty');
            const increaseBtn = document.getElementById('increase-qty');
            const addToCartBtn = document.getElementById('add-to-cart-btn');

            decreaseBtn.addEventListener('click', () => {
                let qty = parseInt(quantityInput.value);
                if (qty > 1) {
                    quantityInput.value = qty - 1;
                }
            });

            increaseBtn.addEventListener('click', () => {
                let qty = parseInt(quantityInput.value);
                quantityInput.value = qty + 1;
            });

            addToCartBtn.addEventListener('click', () => {
                const qty = parseInt(quantityInput.value);
                addToCart(product.id, qty);
                alert(`${product.name} (x${qty}) added to cart!`);
            });

        } else {
            productDetailsContainer.innerHTML = '<p>Product not found.</p>';
        }
    }

    
    const cartItemsContainer = document.getElementById('cart-items');
    const totalAmountSpan = document.getElementById('total-amount');

    function getCart() {
        const cart = localStorage.getItem('cart');
        return cart ? JSON.parse(cart) : [];
    }

    function saveCart(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function addToCart(productId, quantity = 1) {
        let cart = getCart();
        const product = products.find(p => p.id === productId);

        if (product) {
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({ ...product, quantity });
            }
            saveCart(cart);
            renderCart();
        }
    }

    function updateQuantity(productId, newQuantity) {
        let cart = getCart();
        const item = cart.find(i => i.id === productId);
        if (item) {
            item.quantity = newQuantity;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== productId);
            }
            saveCart(cart);
            renderCart();
        }
    }

    function removeFromCart(productId) {
        let cart = getCart();
        cart = cart.filter(item => item.id !== productId);
        saveCart(cart);
        renderCart();
    }

    function renderCart() {
        if (!cartItemsContainer) return;

        const cart = getCart();
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                total += item.price * item.quantity;
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)}</p>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-selector">
                            <button class="decrease-qty" data-id="${item.id}">-</button>
                            <input type="text" class="quantity-input" data-id="${item.id}" value="${item.quantity}" readonly>
                            <button class="increase-qty" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItem);
            });
        }

        if (totalAmountSpan) {
            totalAmountSpan.textContent = `$${total.toFixed(2)}`;
        }

        
        document.querySelectorAll('.decrease-qty').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                let currentQty = getCart().find(i => i.id === id).quantity;
                if (currentQty > 1) {
                    updateQuantity(id, currentQty - 1);
                } else {
                    removeFromCart(id);
                }
            });
        });

        document.querySelectorAll('.increase-qty').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                let currentQty = getCart().find(i => i.id === id).quantity;
                updateQuantity(id, currentQty + 1);
            });
        });

        document.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                removeFromCart(id);
            });
        });
    }
    
    
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(checkoutForm);
            const data = Object.fromEntries(formData.entries());
            
            
            console.log('Order Details:', data);
            alert('Your order has been placed successfully! Thank you for shopping with us.');
            
            
            localStorage.removeItem('cart');
            window.location.href = 'index.html'; 
        });
    }

    
    if (window.location.pathname.includes('shop.html')) {
        renderProducts(products);
    } else if (window.location.pathname.includes('cart.html')) {
        renderCart();
    }
});