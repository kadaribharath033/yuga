const products = [
    {
        id: 1,
        title: "Chronograph Minimalist Watch",
        price: "$299",
        category: "tech",
        image: "./assets/img/watch_luxury.png",
        class: "card-large",
        link: "#"
    },
    {
        id: 2,
        title: "Aura Noise-Cancelling Headphones",
        price: "$349",
        category: "tech",
        image: "./assets/img/headphones_minimal.png",
        class: "card-square",
        link: "#"
    },
    {
        id: 3,
        title: "Boucle Lounge Chair",
        price: "$899",
        category: "home",
        image: "./assets/img/chair_modern.png",
        class: "card-tall",
        link: "#"
    },
    {
        id: 4,
        title: "Brass Horizon Lamp",
        price: "$145",
        category: "home",
        image: "./assets/img/lamp_minimal.png",
        class: "card-square",
        link: "#"
    },
    {
        id: 5,
        title: "Eternity Gold Ring",
        price: "$550",
        category: "jewelry",
        image: "./assets/img/ring_gold.png",
        class: "card-wide",
        link: "#"
    },
    {
        id: 6,
        title: "Noir Essence Perfume",
        price: "$120",
        category: "lifestyle",
        image: "./assets/img/perfume_bottle.png",
        class: "card-square",
        link: "#"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Function to render products
    function renderProducts(filter = 'all') {
        grid.innerHTML = ''; // Clear grid
        
        const filteredProducts = filter === 'all' 
            ? products 
            : products.filter(p => p.category === filter);

        filteredProducts.forEach(product => {
            const card = document.createElement('a');
            card.href = product.link;
            card.className = `product-card ${product.class} fade-in`;
            card.setAttribute('data-category', product.category);
            
            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
                <div class="product-static-info">
                    <div class="static-title">${product.title}</div>
                    <div class="static-price">${product.price}</div>
                </div>
                <div class="product-overlay">
                    <div class="product-info">
                        <h3 class="product-title">${product.title}</h3>
                        <p class="product-price">${product.price}</p>
                        <span class="cta-button">View on Amazon</span>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
        });
    }

    // Initial render
    renderProducts();

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Re-render
            const filterValue = e.target.getAttribute('data-filter');
            renderProducts(filterValue);
        });
    });
});
