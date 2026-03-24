/* =========================
   CARRITO.JS - FUNCIONES DEL CARRITO
========================= */

// userPhone ya está declarado en script.js, no redeclcar aquí

/* =========================
   OBTENER CARRITO DEL LOCALSTORAGE
========================= */
function obtenerCarrito() {
    const carrito = JSON.parse(localStorage.getItem('cart')) || [];
    console.log('Carrito cargado:', carrito);
    return carrito;
}

/* =========================
   FORMATO PRECIO
========================= */
function formatPrice(price) {
    const numPrice = Number(price) || 0;
    return '$' + numPrice.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/* =========================
   CARGAR CARRITO
========================= */
function loadCart() {
    const cart = obtenerCarrito();
    console.log('📦 loadCart() ejecutado. Carrito:', cart);
    console.log('📦 Cantidad de productos:', cart.length);
    
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) {
        console.warn('⚠️ Elementos del carrito no encontrados');
        return;
    }

    cartItems.innerHTML = "";
    let total = 0;

    console.log('Cantidad de productos:', cart.length);

    if (cart.length === 0) {
        cartItems.innerHTML = `<p style="text-align:center;color:#aaa;margin-top:40px;font-size:16px;">Tu carrito está vacío</p>`;
        cartTotal.innerText = "0";
        console.log('Carrito vacío');
        return;
    }

    cart.forEach((item, index) => {
        const quantity = item.quantity || 1;
        const price = item.price || 0;
        const itemTotal = price * quantity;
        total += itemTotal;
        console.log(`Renderizando producto ${index}:`, item.name || 'Sin nombre', 'Cantidad:', quantity);
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <img src="${item.img || 'images/placeholder.jpg'}" alt="${item.name || 'Producto'}">
            <div class="cart-item-info">
                <strong>${item.name || 'Producto sin nombre'}</strong>
                <div>Talla: ${item.size || 'N/A'}</div>
                <div>${formatPrice(price)} c/u</div>
            </div>
            <div class="cantidad-control">
                <button class="btn-restar" onclick="changeQuantity(${index}, -1)">-</button>
                <span class="cantidad">${quantity}</span>
                <button class="btn-sumar" onclick="changeQuantity(${index}, 1)">+</button>
            </div>
            <div class="item-total">${formatPrice(itemTotal)}</div>
            <button class="remove-btn" onclick="removeItem(${index})">Eliminar</button>
        `;
        cartItems.appendChild(div);
    });

    console.log('Total calculado:', formatPrice(total));
    cartTotal.innerText = formatPrice(total);
    actualizarContadorCarrito(); // ✓ Actualizar contador al cargar
}

/* =========================
   ELIMINAR PRODUCTO
========================= */
function removeItem(index) {
    let cart = obtenerCarrito();
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('Producto eliminado. Carrito actualizado:', cart);
    loadCart();
    actualizarContadorCarrito(); // ✓ Actualizar contador
}

/* =========================
   CAMBIAR CANTIDAD
========================= */
function changeQuantity(index, delta) {
    let cart = obtenerCarrito();
    if (cart[index]) {
        cart[index].quantity = (cart[index].quantity || 1) + delta;
        if (cart[index].quantity < 1) {
            cart[index].quantity = 1;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log(`Cantidad cambiada para ${cart[index].name || 'Producto'}: ${cart[index].quantity}`);
        loadCart();
        actualizarContadorCarrito(); // ✓ Actualizar contador
    }
}

/* =========================
   MODAL COMPRA
========================= */
function openCheckout() {
    const cart = obtenerCarrito();
    if (cart.length === 0) {
        alert("Tu carrito está vacío. Agrega productos primero.");
        return;
    }
    const modal = document.getElementById("purchaseModal");
    if (modal) {
        modal.style.display = "flex";
    }
}

function closePurchase() {
    const modal = document.getElementById("purchaseModal");
    if (modal) {
        modal.style.display = "none";
    }
}

/* =========================
   ENVIAR POR WHATSAPP
========================= */
function sendWhatsAppOrder() {
    const cart = obtenerCarrito();
    const name = document.getElementById("customerName").value;
    const city = document.getElementById("customerCity").value;
    const address = document.getElementById("customerAddress").value;
    const phone = document.getElementById("customerPhone").value;

    if (!name || !city || !address || !phone) {
        alert("Por favor completa todos los campos.");
        return;
    }

    console.log('Enviando pedido para:', name);

    let message = `Hola, quiero hacer un pedido:\n\n`;
    message += `Nombre: ${name}\n`;
    message += `Ciudad: ${city}\n`;
    message += `Dirección: ${address}\n`;
    message += `Teléfono: ${phone}\n\n`;
    message += `Productos:\n`;

    cart.forEach(item => {
        message += `- ${item.name} (Talla: ${item.size}) - ${formatPrice(item.price)}\n`;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `\nTotal: ${formatPrice(total)}\n\n`;
    message += `Gracias!`;

    const whatsappUrl = `https://wa.me/${userPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Limpiar carrito después del pedido
    localStorage.setItem('cart', JSON.stringify([]));
    console.log('Pedido enviado. Carrito limpiado.');
    loadCart();
    closePurchase();
}

/* =========================
   INICIALIZAR
========================= */
document.addEventListener("DOMContentLoaded", function() {
    console.log('✅ carrito.js cargado correctamente');
    console.log('✅ userPhone disponible:', userPhone);
    console.log('✅ Cargando carrito...');
    loadCart();
});