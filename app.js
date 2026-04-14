document.addEventListener('DOMContentLoaded', () => {
    const addProductForm = document.getElementById('addProductForm');
    const productList = document.getElementById('productList');
    const qrModal = document.getElementById('qrModal');
    const closeModal = document.getElementById('closeModal');
    const qrcodeBox = document.getElementById('qrcodeBox');
    const qrProductName = document.getElementById('qrProductName');
    const downloadQrBtn = document.getElementById('downloadQrBtn');
    const validationLink = document.getElementById('validationLink');
    let qrCodeInstance = null;

    // Load products from LocalStorage
    let products = JSON.parse(localStorage.getItem('inventory_products')) || [];

    const saveProducts = () => {
        localStorage.setItem('inventory_products', JSON.stringify(products));
    };

    const renderProducts = () => {
        productList.innerHTML = '';
        if (products.length === 0) {
            productList.innerHTML = '<p style="color:var(--text-muted); padding: 1rem; grid-column: 1 / -1; text-align: center;">No products added yet.</p>';
            return;
        }

        products.forEach(product => {
            const item = document.createElement('div');
            item.className = 'product-item';
            item.innerHTML = `
                <h3>${product.name}</h3>
                <p>SKU: ${product.sku}<br>Price: $${product.price}</p>
                <div class="product-actions">
                    <button class="btn-qr" data-id="${product.id}">
                        <i data-lucide="qr-code"></i> Show QR
                    </button>
                    <button class="btn-delete" data-id="${product.id}">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            `;
            productList.appendChild(item);
        });

        // Re-initialize icons for newly added DOM elements
        if (window.lucide) {
            window.lucide.createIcons();
        }

        // Attach event listeners
        document.querySelectorAll('.btn-qr').forEach(btn => {
            btn.addEventListener('click', (e) => showQrCode(e.currentTarget.dataset.id));
        });

        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => deleteProduct(e.currentTarget.dataset.id));
        });
    };

    const generateId = () => {
        return 'prod_' + Math.random().toString(36).substr(2, 9);
    };

    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newProduct = {
            id: generateId(),
            name: document.getElementById('productName').value,
            sku: document.getElementById('productSKU').value,
            price: document.getElementById('productPrice').value,
            timestamp: new Date().toISOString()
        };

        products.push(newProduct);
        saveProducts();
        renderProducts();
        addProductForm.reset();
        
        // Show QR code right away for the new product
        showQrCode(newProduct.id);
    });

    const deleteProduct = (id) => {
        if(confirm('Are you sure you want to delete this product?')) {
            products = products.filter(p => p.id !== id);
            saveProducts();
            renderProducts();
        }
    };

    const showQrCode = (id) => {
        const product = products.find(p => p.id === id);
        if (!product) return;

        qrProductName.textContent = product.name;
        qrcodeBox.innerHTML = ''; // Clear previous QR

        // Determine base URL, assuming validate.html is in same folder
        let baseUrl = window.location.href.split('?')[0];
        baseUrl = baseUrl.substring(0, baseUrl.lastIndexOf('/'));
        
        // If file is directly opened and window.location.href doesn't end with slash
        const validateUrl = `${baseUrl}/validate.html?id=${product.id}`;

        validationLink.href = validateUrl;

        qrCodeInstance = new QRCode(qrcodeBox, {
            text: validateUrl,
            width: 180,
            height: 180,
            colorDark : "#000000",
            colorLight : "#ffffff",
            correctLevel : QRCode.CorrectLevel.H
        });

        // Update download link after generation (delay slightly for canvas render)
        setTimeout(() => {
            const canvas = qrcodeBox.querySelector('canvas');
            if(canvas) {
                downloadQrBtn.href = canvas.toDataURL('image/png');
            }
        }, 300);

        qrModal.classList.remove('hidden');
    };

    closeModal.addEventListener('click', () => {
        qrModal.classList.add('hidden');
    });

    // Initial render
    renderProducts();
});
