document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const resultContainer = document.getElementById('validationResult');
    const headerIcon = document.querySelector('.header-icon');
    const headerTitle = document.querySelector('h1');

    // Simulate a brief validation delay for UX
    setTimeout(() => {
        if (!productId) {
            showError("Invalid or missing product code.");
            return;
        }

        // Fetch from local storage (acting as our mock DB for this frontend-only app)
        const products = JSON.parse(localStorage.getItem('inventory_products')) || [];
        const product = products.find(p => p.id === productId);

        if (product) {
            showSuccess(product);
        } else {
            showError("Product not found or is counterfeit.");
        }
    }, 1200);

    const showSuccess = (product) => {
        headerIcon.setAttribute('data-lucide', 'check-decagram');
        headerIcon.classList.add('text-green');
        headerTitle.textContent = "Product Verified";
        
        resultContainer.classList.remove('loading');
        
        const dateStr = new Date(product.timestamp).toLocaleString();
        
        resultContainer.innerHTML = `
            <div style="text-align: left;">
                <div class="detail-row">
                    <span class="detail-label">Status</span>
                    <span class="detail-value text-green" style="display:flex;align-items:center;gap:0.25rem;">
                        <i data-lucide="shield-check" style="width:16px;height:16px;"></i> Authentic
                    </span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Product Name</span>
                    <span class="detail-value">${product.name}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">SKU Code</span>
                    <span class="detail-value">${product.sku}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Price</span>
                    <span class="detail-value">$${product.price}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Created At</span>
                    <span class="detail-value">${dateStr}</span>
                </div>
            </div>
            <button class="btn-primary" onclick="window.close()" style="margin-top: 2rem; width: 100%;">Close Window</button>
        `;
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    const showError = (message) => {
        headerIcon.setAttribute('data-lucide', 'alert-triangle');
        headerIcon.classList.add('text-red');
        headerIcon.classList.remove('text-green');
        headerTitle.textContent = "Validation Failed";
        
        resultContainer.classList.remove('loading');
        resultContainer.innerHTML = `
            <p class="text-red" style="font-weight: 600; font-size: 1.1rem; margin-bottom: 1rem;">${message}</p>
            <p style="color: var(--text-muted); font-size: 0.9rem;">
                This product could not be verified in our current records. It may be unauthorized or counterfeit.
            </p>
            <button class="btn-secondary" onclick="window.close()" style="margin-top: 2rem; width: 100%; display:block; text-align:center;">Close Window</button>
        `;
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };
});
