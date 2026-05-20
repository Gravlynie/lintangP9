// Daftar Mock Data Produk Kue Toko Tatang
const products = [
    {
        id: 1,
        name: "Kue Lapis Legit Premium",
        category: "Kue Basah",
        price: 75000,
        desc: "Lapis legit beraroma mentega pilihan premium dengan rempah khas yang harum.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Nastar Keju Lumer",
        category: "Kue Kering",
        price: 65000,
        desc: "Kue nastar renyah lembut dengan isian selai nanas manis madu dan taburan keju gurih.",
        image: "https://images.unsplash.com/photo-1612240498936-65f5101365d2?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Croissant Cokelat Pastry",
        category: "Roti & Pastry",
        price: 18000,
        desc: "Pastry ala Perancis yang berlapis renyah di luar, bertekstur lembut di dalam.",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Kue Black Forest Klasik",
        category: "Kue Ulang Tahun",
        price: 185000,
        desc: "Kue spons cokelat kaya rasa berbalut krim segar dan topping parutan dark chocolate murni.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Kue Lemper Ayam Spesial",
        category: "Kue Basah",
        price: 8000,
        desc: "Ketan kukus gurih isi suwiran ayam berbumbu tebal khas tradisional jawa.",
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Brownies Panggang Almond",
        category: "Roti & Pastry",
        price: 45000,
        desc: "Brownies panggang dengan tekstur fudgy cokelat pekat dipadu renyahnya potongan kacang almond.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80"
    }
];

// State penampung isi keranjang belanjaan
let cart = [];

// Elemen DOM
const productsContainer = document.getElementById('products-container');
const searchInput = document.getElementById('search-input');
const categoryButtons = document.querySelectorAll('.cat-btn');
const cartToggle = document.getElementById('cart-toggle');
const cartClose = document.getElementById('cart-close');
const cartSidebar = document.getElementById('cart-sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

// Helper mengubah angka biasa menjadi format mata uang Rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(number);
}

// Fungsi mencetak produk kue ke dalam layout grid
function displayProducts(productsToRender) {
    productsContainer.innerHTML = "";
    if(productsToRender.length === 0) {
        productsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #888; margin: 20px 0;">Menu kue tidak ditemukan...</p>`;
        return;
    }
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-meta">
                    <span class="price">${formatRupiah(product.price)}</span>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productsContainer.appendChild(productCard);
    });
}

// Event handler klik filter kategori menu
categoryButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        const category = e.target.getAttribute('data-category');
        if(category === 'semua') {
            displayProducts(products);
        } else {
            const filtered = products.filter(p => p.category === category);
            displayProducts(filtered);
        }
    });
});

// Fitur menyaring kue secara langsung (Live Search)
searchInput.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(keyword) || p.desc.toLowerCase().includes(keyword));
    displayProducts(filtered);
});

// Memasukkan barang ke dalam keranjang belanja
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    openCart();
}

// Menambah atau mengurangi jumlah pcs item di dalam sidebar drawer
function changeQty(id, action) {
    const cartItem = cart.find(item => item.id === id);
    if (action === 'increase') {
        cartItem.qty++;
    } else if (action === 'decrease') {
        cartItem.qty--;
        if (cartItem.qty === 0) {
            cart = cart.filter(item => item.id !== id);
        }
    }
    updateCartUI();
}

// Mengupdate visual tampilan kalkulasi keranjang belanja
function updateCartUI() {
    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    cartCount.innerText = totalItems;

    cartItemsContainer.innerHTML = "";
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align: center; color: #888; margin-top: 35px;">Keranjang Anda kosong</p>`;
        cartTotal.innerText = formatRupiah(0);
        return;
    }

    cart.forEach(item => {
        const itemRow = document.createElement('div');
        itemRow.classList.add('cart-item');
        itemRow.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <span class="item-price">${formatRupiah(item.price * item.qty)}</span>
                <div class="cart-item-qty">
                    <button onclick="changeQty(${item.id}, 'decrease')">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${item.id}, 'increase')">+</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(itemRow);
    });

    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    cartTotal.innerText = formatRupiah(totalPrice);
}

// Buka - Tutup Navigasi Sidebar Drawer Keranjang
function openCart() {
    cartSidebar.classList.add('open');
    sidebarOverlay.classList.add('show');
}

function closeCart() {
    cartSidebar.classList.remove('open');
    sidebarOverlay.classList.remove('show');
}

cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
sidebarOverlay.addEventListener('click', closeCart);

// Menjalankan render produk pertama kali saat halaman dibuka
document.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);
});