/* ============================================================
   PRODUCTOS - CALZADO DINÁMICO
   ============================================================ */

// ── ARRAY DE PRODUCTOS ──
const productos = [
    // Nike
    {
        id: 1,
        nombre: "Air Force 1",
        marca: "nike",
        precio: 140000,
        imagen: "images/f1.JPG"
    },

    {
        id: 2,
        nombre: "Air Force 1 en Bota",
        marca: "nike",
        precio: 145000,
        imagen: "images/f1_bota.JPG"
    },

    {
        id: 3,
        nombre: "Air Max Plus",
        marca: "nike",
        precio: 140000,
        imagen: "images/n_tn_black.JPG"
    },

    {
        id: 4,
        nombre: "Air Max Plus Origins Waterway",
        marca: "nike",
        precio: 140000,
        imagen: "images/tn_mujer_blue.JPG"
    },

    {
        id: 5,
        nombre: "Dunk Low Verdes",
        marca: "nike",
        precio: 140000,
        imagen: "images/j1_slow_greenO.JPG"
    },

    {
        id: 6,
        nombre: "Dunk Low Purple",
        marca: "nike",
        precio: 140000,
        imagen: "images/j1_slow_blue.JPG"
    },

    {
        id: 7,
        nombre: "Dunk Low Beige",
        marca: "nike",
        precio: 140000,
        imagen: "images/j1_slow_beige.JPG"
    },

    {
        id: 8,
        nombre: "Dunk Low Rojo",
        marca: "nike",
        precio: 140000,
        imagen: "images/j1_red_slow.JPG"
    },

    {
        id: 9,
        nombre: "Dunk Low Cafe",
        marca: "nike",
        precio: 140000,
        imagen: "images/j1_coffe.JPG"
    },

    {
        id: 10,
        nombre: "SB Dunk Low Rayssa Leal",
        marca: "nike",
        precio: 140000,
        imagen: "images/j1_01morada.JPG"
    },

    // Adidas
    {
        id: 101,
        nombre: "Adistar",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_adistar1.JPG"
    },

    {
        id: 102,
        nombre: "Terrex Negra Gris",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_black_orange.JPG"
    },

    {
        id: 103,
        nombre: "Terrex Azul",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_blueO.JPG"
    },

    {
        id: 104,
        nombre: "Terrex Gris",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_gris.JPG"
    },

    {
        id: 105,
        nombre: "Bounce Classic",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_classic_bw.JPG"
    },

    {
        id: 106,
        nombre: "Ultra Boost",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_mujer_blackb.JPG"
    },

    {
        id: 107,
        nombre: "Bounce Lila",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_white_purple.JPG"
    },

    {
        id: 108,
        nombre: "Bounce Rosa Dama",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_white_rouse.JPG"
    },

    {
        id: 109,
        nombre: "Bounce Rosa Dama",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_white_rouse.JPG"
    },

    {
        id: 110,
        nombre: "Bounce Azul Dama",
        marca: "adidas",
        precio: 140000,
        imagen: "images/a_white2blue.JPG"
    },

    // Jordan

    // Louis Vuitton
    {
        id: 301,
        nombre: "LV Skate Negro",
        marca: "louisvuitton",
        precio: 160000,
        imagen: "images/lv_black_white.JPG"
    },

    {
        id: 302,
        nombre: "LV Skate Beige",
        marca: "louisvuitton",
        precio: 160000,
        imagen: "images/lv_beige.JPG"
    },

    {
        id: 302,
        nombre: "LV Skate Blanco",
        marca: "louisvuitton",
        precio: 160000,
        imagen: "images/lv_white.JPG"
    },

    {
        id: 303,
        nombre: "LV Skate Trainer",
        marca: "louisvuitton",
        precio: 160000,
        imagen: "images/lv_black1.JPG"
    },

    // New Balance
    {
        id: 701,
        nombre: "New Balance 574",
        marca: "newbalance",
        precio: 140000,
        imagen: "images/nb_white.JPG"
    },

    // Rebook
    {
        id: 801,
        nombre: "Ex-O-Fit Hi",
        marca: "reebok",
        precio: 150000,
        imagen: "images/r_black.JPG"
    },

    {
        id: 802,
        nombre: "Classic Leather Anuel AA",
        marca: "reebok",
        precio: 150000,
        imagen: "images/r_anuel.JPG"
    },

    {
        id: 803,
        nombre: "Classic Leather",
        marca: "reebok",
        precio: 150000,
        imagen: "images/r_white_slow.JPG"
    },

     // Tommy Hilfiger
    {
        id: 801,
        nombre: "New Runner Eva Mix",
        marca: "tommyhilfiger",
        precio: 150000,
        imagen: "images/th_black.JPG"
    },

     // Dolce Gabbana
    {
        id: 901,
        nombre: "Dolce Gabanna Lace",
        marca: "dolcegabbana",
        precio: 150000,
        imagen: "images/dolcegabanna.JPG"
    },

     // Hugos Boss
    {
        id: 1001,
        nombre: "Boss Negro",
        marca: "hugoboss",
        precio: 150000,
        imagen: "images/boss_black.JPG"
    },

    {
        id: 1002,
        nombre: "Boss Blanco",
        marca: "hugoboss",
        precio: 150000,
        imagen: "images/boss_white.JPG"
    },


    // AQUÍ PUEDES AGREGAR MÁS PRODUCTOS
    // Simplemente agrega un nuevo objeto con:
    // {
    //     id: número_unico,
    //     nombre: "Nombre del producto",
    //     marca: "nike" | "adidas" | "jordan" | "asics" | "louisvuitton",
    //     precio: número,
    //     imagen: "ruta/a/imagen.jpg"
    // },
];

// ── MARCAS DISPONIBLES ──
const marcas = [
    { id: "todos", nombre: "Todos" },
    { id: "nike", nombre: "Nike" },
    { id: "adidas", nombre: "Adidas" },
    { id: "jordan", nombre: "Jordan" },
    { id: "louisvuitton", nombre: "Louis Vuitton" },
    { id: "reebok", nombre: "Reebok" },
    { id: "newbalance", nombre: "New Balance" },
    { id: "tommyhilfiger", nombre: "Tommy Hilfiger" },
    { id: "dolcegabbana", nombre: "Dolce Gabbana" },
    { id: "hugoboss", nombre: "Hugo Boss" },
]

// ── RENDERIZAR FILTROS DE MARCA ──
function renderizarFiltros() {
    const filtrosContainer = document.getElementById("filtrosMarcas");
    if (!filtrosContainer) return;

    filtrosContainer.innerHTML = "";

    marcas.forEach(marca => {
        const btn = document.createElement("button");
        btn.classList.add("filter-btn");
        if (marca.id === "todos") {
            btn.classList.add("active");
        }
        btn.textContent = marca.nombre;
        btn.onclick = () => {
            if (marca.id === "todos") {
                renderizarProductos(productos);
            } else {
                filtrarPorMarca(marca.id);
            }
            actualizarBotonesActivos(marca.id);
        };
        filtrosContainer.appendChild(btn);
    });
}

// ── ACTUALIZAR BOTONES ACTIVOS ──
function actualizarBotonesActivos(marcaActiva) {
    const botones = document.querySelectorAll(".filter-btn");
    botones.forEach(btn => {
        btn.classList.remove("active");
        if (btn.textContent === marcas.find(m => m.id === marcaActiva)?.nombre || 
            (marcaActiva === "todos" && btn.textContent === "Todos")) {
            btn.classList.add("active");
        }
    });
}

// ── FUNCIÓN PARA RENDERIZAR PRODUCTOS ──
function renderizarProductos(productosList) {
    const container = document.getElementById("calzadoContainer");
    if (!container) return;

    container.innerHTML = "";

    if (productosList.length === 0) {
        container.innerHTML = `<p style="text-align:center;color:#aaa;grid-column:1/-1;padding:40px;">No hay productos disponibles</p>`;
        return;
    }

    productosList.forEach(producto => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
            <h3>${producto.nombre}</h3>
            <p class="price">$${producto.precio.toLocaleString()}</p>
            <select id="size-${producto.id}">
                <option value="">Seleccionar talla</option>
                ${[35,36,37,38,39,40,41,42,43].map(t => `<option value="${t}">Talla ${t}</option>`).join("")}
            </select>
            <button onclick="addToCart(${producto.id})" class="card-btn">Agregar al carrito</button>
        `;
        container.appendChild(card);
    });
}

// ── FUNCIÓN PARA FILTRAR POR MARCA ──
function filtrarPorMarca(marca) {
    const filtrados = productos.filter(p => p.marca === marca);
    renderizarProductos(filtrados);
}

// ── INICIALIZAR ──
document.addEventListener("DOMContentLoaded", function () {
    renderizarFiltros();
    renderizarProductos(productos);
    actualizarContadorCarrito();
});

// ── ACTUALIZAR CONTADOR CARRITO ──
function actualizarContadorCarrito() {
    const cartCount = document.getElementById("cartCount");
    if (cartCount) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cartCount.innerText = cart.length;
    }
}