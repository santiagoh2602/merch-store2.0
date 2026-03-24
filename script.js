/* =========================
   CONTADOR MUNDIAL 2026
   Apertura: 11 junio 2026
========================= */
(function startCountdown() {
    const target = new Date('2026-06-11T18:00:00-05:00'); // hora Colombia

    function pad(n) { return String(n).padStart(2, '0'); }

    function tick() {
        const now  = new Date();
        const diff = target - now;

        if (diff <= 0) {
            document.getElementById('cd-days').textContent  = '00';
            document.getElementById('cd-hours').textContent = '00';
            document.getElementById('cd-mins').textContent  = '00';
            document.getElementById('cd-secs').textContent  = '00';
            return;
        }

        const days  = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const mins  = Math.floor((diff % 3600000)  / 60000);
        const secs  = Math.floor((diff % 60000)    / 1000);

        const dEl = document.getElementById('cd-days');
        const hEl = document.getElementById('cd-hours');
        const mEl = document.getElementById('cd-mins');
        const sEl = document.getElementById('cd-secs');

        if (dEl) dEl.textContent  = pad(days);
        if (hEl) hEl.textContent  = pad(hours);
        if (mEl) mEl.textContent  = pad(mins);
        if (sEl) sEl.textContent  = pad(secs);
    }

    tick();
    setInterval(tick, 1000);
})();

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let userPhone = "573227067516";

console.log('script.js cargado. Carrito inicial:', cart);

/* =========================
   MANEJAR SELECCIÓN DE TALLAS
========================= */
document.addEventListener('DOMContentLoaded', function() {
    // Manejar selección de tallas para la camiseta (id 46)
    const tallasContainer = document.getElementById('tallas-46');
    if (tallasContainer) {
        const botonesTalla = tallasContainer.querySelectorAll('.talla');
        const sizeInput = document.getElementById('size-46');
        
        botonesTalla.forEach(btn => {
            btn.addEventListener('click', function() {
                // Quitar active de todas
                botonesTalla.forEach(b => b.classList.remove('active'));
                // Agregar active a la seleccionada
                this.classList.add('active');
                // Actualizar el valor del input hidden
                sizeInput.value = this.dataset.size;
                console.log('Talla seleccionada:', this.dataset.size);
            });
        });
    }
});

/* =========================
   OBTENER CARRITO FRESCO DEL LOCALSTORAGE
========================= */
function obtenerCarritoFresco() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    console.log('Carrito refrescado desde localStorage:', cart);
    return cart;
}

/* =========================
   FORMATO PRECIO
========================= */
function formatPrice(price) {
    return '$' + price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/* =========================
   HAMBURGER MENU
========================= */
document.addEventListener("DOMContentLoaded", function () {

    // ✓ ACTUALIZAR CONTADOR AL CARGAR LA PÁGINA
    actualizarContadorCarrito();

    const hamburger = document.getElementById("hamburger");
    const mainNav   = document.getElementById("mainNav");

    if (hamburger && mainNav) {
        hamburger.addEventListener("click", function () {
            hamburger.classList.toggle("open");
            mainNav.classList.toggle("open");
        });

        // Cierra el nav al hacer click en un enlace
        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("open");
                mainNav.classList.remove("open");
            });
        });
    }

    /* =========================
       CARGA DE PRODUCTOS
    ========================= */
    const seleccionContainer = document.getElementById("seleccionContainer");
    const calzadoContainer   = document.getElementById("calzadoContainer");

    // IDs que van en "Selección Colombia" (solo camiseta)
    const seleccionIDs = [46];

    // IDs de calzado (todos menos seleccionIDs)
    const calzadoIDs = [];
    for (let i = 1; i <= 68; i++) {
        if (!seleccionIDs.includes(i)) {
            calzadoIDs.push(i);
        }
    }

    function createProductCard(i) {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="images/producto-${i}.jpg.JPG" alt="Producto ${i}" loading="lazy">
            <h3>Producto ${i}</h3>
            <p class="price">$140.000</p>
            <select id="size-${i}">
                <option value="">Seleccionar talla</option>
                ${[35,36,37,38,39,40,41,42,43]
                    .map(t => `<option value="${t}">Talla ${t}</option>`).join("")}
            </select>
            <button onclick="addToCart(${i})">🛒 Agregar al carrito</button>
        `;

        return card;
    }

    // Cargar productos según la página
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        // Solo camiseta en Home
        seleccionIDs.forEach(i => {
            if (seleccionContainer) {
                seleccionContainer.appendChild(createProductCard(i));
            }
        });
    } else if (window.location.pathname.includes('calzado.html')) {
        // Solo calzado en página calzado
        calzadoIDs.forEach(i => {
            if (calzadoContainer) {
                calzadoContainer.appendChild(createProductCard(i));
            }
        });
    }

    // Galería de producto en Home (Camiseta de Colombia)
    const galleryImages = document.querySelectorAll("#productGallery img");
    const lightboxEl    = document.getElementById("imageLightbox");
    const lightboxImg   = document.getElementById("lightboxImage");

    galleryImages.forEach(img => {
        img.addEventListener("click", () => {
            if (lightboxEl && lightboxImg) {
                lightboxImg.src = img.dataset.large || img.src;
                lightboxEl.style.display = "flex";
            }
        });
    });

    if (lightboxEl) {
        lightboxEl.addEventListener("click", (ev) => {
            if (ev.target === lightboxEl) {
                lightboxEl.style.display = "none";
            }
        });
    }
});

// Función global para cerrar el lightbox
function closeLightbox() {
    const lightboxEl = document.getElementById("imageLightbox");
    if (lightboxEl) {
        lightboxEl.style.display = "none";
    }
}


/* =========================
   AGREGAR AL CARRITO
========================= */
function addToCart(id) {
    obtenerCarritoFresco(); // Refrescar carrito desde localStorage
    
    const sizeEl = document.getElementById(`size-${id}`);
    const size   = sizeEl ? sizeEl.value : "";

    console.log(`Intentando agregar producto ${id} con talla ${size}`);

    if (!size) {
        alert("Por favor selecciona una talla antes de agregar.");
        return;
    }

    // Producto especial: Camiseta Colombia (id 46)
    if (id === 46) {
        const producto = {
            name:  "Camiseta de Colombia",
            // PRECIO CAMISETA COLOMBIA (EDITAR AQUÍ)
            price: 80000,
            size:  size,
            img:   "images/camiseta_model.JPG",
            quantity: 1
        };
        cart.push(producto);
        console.log('Camiseta agregada:', producto);
    } else {
        // Buscar producto en el array de productos (calzado)
        let nombre = `Producto ${id}`;
        let precio = 140000;
        let img = `images/producto-${id}.jpg.JPG`;

        if (typeof productos !== 'undefined') {
            const producto = productos.find(p => p.id === id);
            if (producto) {
                nombre = producto.nombre || nombre;
                precio = producto.precio || precio;
                img = producto.imagen || img;
            }
        }

        // Validar datos
        if (!nombre || typeof precio !== 'number' || !img) {
            console.error('Error: Datos del producto incompletos', { nombre, precio, img });
            alert('Error al agregar producto. Datos incompletos.');
            return;
        }

        const item = {
            name:  nombre,
            price: precio,
            size:  size,
            img:   img,
            quantity: 1
        };
        cart.push(item);
        console.log('Producto agregado:', item);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('Carrito guardado en localStorage:', cart);
    updateCartCount();
    showToast();
}


/* =========================
   ACTUALIZAR CONTADOR CARRITO - FUNCIÓN UNIFICADA
========================= */
function actualizarContadorCarrito() {
    try {
        const carrito = JSON.parse(localStorage.getItem('cart')) || [];
        const totalCantidad = carrito.reduce((acc, item) => {
            return acc + (item.quantity || 1);
        }, 0);
        
        const contador = document.getElementById('cartCount');
        if (contador) {
            contador.textContent = totalCantidad;
            console.log(`✓ Contador actualizado: ${totalCantidad} productos`);
        } else {
            console.warn('⚠️ Elemento #cartCount no encontrado en esta página');
        }
    } catch (error) {
        console.error('❌ Error al actualizar contador:', error);
    }
}

// Mantener compatibilidad con nombre anterior
function updateCartCount() {
    actualizarContadorCarrito();
}


/* =========================
   ELIMINAR PRODUCTO (solo para compatibilidad, pero no se usa aquí)
========================= */
function removeItem(index) {
    obtenerCarritoFresco();
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('Producto en índice ' + index + ' eliminado. Carrito actualizado:', cart);
    updateCartCount();
}


/* =========================
   TOAST
========================= */
function showToast() {
    const toast    = document.getElementById("toast");
    const cartIcon = document.querySelector(".cart-icon");

    toast.classList.add("show");
    if (cartIcon) {
        cartIcon.style.transform = "scale(1.2)";
    }

    setTimeout(() => {
        toast.classList.remove("show");
        if (cartIcon) cartIcon.style.transform = "scale(1)";
    }, 2200);
}

/* =========================
   INICIALIZAR
========================= */
document.addEventListener("DOMContentLoaded", function () {
    console.log('DOMContentLoaded disparado en script.js');
    obtenerCarritoFresco();
    updateCartCount();
});

/* =========================
   FUNCIONES PARA MODAL (CALZADO.HTML)
========================= */
function openCheckout() {
    obtenerCarritoFresco();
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

function sendWhatsAppOrder() {
    obtenerCarritoFresco();
    const name    = document.getElementById("customerName").value.trim();
    const city    = document.getElementById("customerCity").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const phone   = document.getElementById("customerPhone").value.trim();

    if (!name || !city || !address || !phone) {
        alert("Por favor completa todos los datos antes de confirmar.");
        return;
    }

    console.log('Preparando mensaje de WhatsApp con ' + cart.length + ' productos');

    let message = `Hola, quiero hacer un pedido:\n\n`;
    message += `Nombre: ${name}\n`;
    message += `Ciudad: ${city}\n`;
    message += `Dirección: ${address}\n`;
    message += `Teléfono: ${phone}\n\n`;
    message += `Productos:\n`;

    cart.forEach(item => {
        message += `- ${item.name} (Talla: ${item.size}) - $${item.price.toLocaleString()}\n`;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `\nTotal: $${total.toLocaleString()}\n`;
    message += `Gracias!`;

    window.open(`https://wa.me/${userPhone}?text=${encodeURIComponent(message)}`, "_blank");

    // Limpiar carrito
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    closePurchase();
}



