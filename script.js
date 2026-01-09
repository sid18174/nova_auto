document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Cart Functionality
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeModal = document.querySelector('.close-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cartCountElement = document.getElementById('cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const checkoutBtn = document.getElementById('checkout-btn');

    let cart = JSON.parse(localStorage.getItem('novaCart')) || [];

    function updateCartUI() {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach((item, index) => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                itemElement.innerHTML = `
                    <div>
                        <h4>${item.name}</h4>
                        <p>$${item.price}</p>
                    </div>
                    <i class="fas fa-trash remove-item" data-index="${index}"></i>
                `;
                cartItemsContainer.appendChild(itemElement);
                total += parseFloat(item.price);
                count++;
            });
        }

        cartTotalElement.textContent = total.toFixed(2);
        cartCountElement.textContent = count;

        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                removeFromCart(index);
            });
        });
    }

    function addToCart(item) {
        cart.push(item);
        saveCart();
        updateCartUI();
        alert(`${item.name} added to cart!`);
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
    }

    function saveCart() {
        localStorage.setItem('novaCart', JSON.stringify(cart));
    }

    // Initialize UI
    updateCartUI();

    // Event Listeners
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const item = {
                id: button.getAttribute('data-id'),
                name: button.getAttribute('data-name'),
                price: button.getAttribute('data-price')
            };
            addToCart(item);
        });
    });

    cartBtn.addEventListener('click', () => {
        cartModal.style.display = 'block';
    });

    closeModal.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Stripe Checkout Integration
    // PASTE YOUR STRIPE PUBLISHABLE KEY HERE
    const stripe = Stripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

    checkoutBtn.addEventListener('click', async () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        // Simulating a checkout process since we don't have a backend to create a Stripe session
        // In a real application, you would make a fetch request to your server to create a checkout session.

        /*
        // Example backend call:
        const response = await fetch('/create-checkout-session', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ items: cart }),
        });
        const session = await response.json();
        const result = await stripe.redirectToCheckout({
            sessionId: session.id,
        });
        if (result.error) {
            alert(result.error.message);
        }
        */

        // For this demo, we'll just log the action and clear the cart
        console.log('Redirecting to Stripe Checkout with items:', cart);
        alert('Proceeding to Checkout... (Stripe integration placeholder)');

        // Optional: Clear cart after successful checkout simulation
        // cart = [];
        // saveCart();
        // updateCartUI();
        // cartModal.style.display = 'none';
    });
});
