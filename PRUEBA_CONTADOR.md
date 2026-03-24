# 🧪 Guía de Prueba - Contador del Carrito

## ✅ Cambios Realizados

### 1. **script.js** - Función Unificada
```javascript
// Nueva función global que se usa en todas las páginas
function actualizarContadorCarrito() {
    const carrito = JSON.parse(localStorage.getItem('cart')) || [];
    const totalCantidad = carrito.reduce((acc, item) => {
        return acc + (item.quantity || 1);
    }, 0);
    
    const contador = document.getElementById('cartCount');
    if (contador) {
        contador.textContent = totalCantidad;
    }
}
```

✓ Se llamó en **DOMContentLoaded** para actualizar al cargar cada página
✓ Se mantiene compatibilidad con `updateCartCount()`

### 2. **carrito.js** - Sincronización
Se agregó `actualizarContadorCarrito()` en:
- `loadCart()` - Al cargar el carrito
- `removeItem()` - Al eliminar productos
- `changeQuantity()` - Al cambiar cantidades

---

## 🎯 Escenarios de Prueba

### **Escenario 1: Agregar productos desde index.html**
1. Abre `index.html`
2. Verifica que el contador muestre `0`
3. Selecciona talla y agrega la camiseta
4. El contador debe mostrar `1`

### **Escenario 2: Navegar a calzado.html**
1. De index.html, ve a `calzado.html`
2. El contador **debe mantener** el valor `1` (sin que hayas agregado nada)
3. Agrega otro producto
4. El contador debe mostrar `2`

### **Escenario 3: Cambiar cantidades en carrito.html**
1. Abre `carrito.html`
2. Haz clic en `+` para aumentar cantidad
3. El contador en el header debe **actualizarse en tiempo real**

### **Escenario 4: Eliminar productos**
1. En `carrito.html`, haz clic en "Eliminar"
2. El contador debe **disminuir automáticamente**

### **Escenario 5: Navegar de vuelta**
1. De `carrito.html`, vuelve a `index.html`
2. El contador debe muestrar el valor **correcto** (sin NaN)

### **Escenario 6: Limpiar localStorage**
1. Abre las DevTools (F12)
2. Ve a Application > localStorage
3. Busca `'cart'` y verifica que sea un JSON válido
4. Delétalo completamente
5. Recarga `index.html`
6. El contador debe mostrar `0` (no NaN)

---

## 🔍 Verificación en DevTools

Abre la consola (F12) y ejecuta:

```javascript
// Ver el carrito
JSON.parse(localStorage.getItem('cart'))

// Actualizar contador manualmente
actualizarContadorCarrito()

// Ver el elemento del contador
document.getElementById('cartCount')
```

---

## ✨ Validaciones Implementadas

✅ **Clave correcta**: Usa `'cart'` (no `'carrito'`)
✅ **Validación de cantidad**: Usa `item.quantity || 1`
✅ **Validación de elemento**: Verifica que `#cartCount` exista antes de actualizar
✅ **Sin NaN**: Toda operación es segura contra valores undefined
✅ **Ubicuidad**: Se ejecuta en TODAS las páginas

---

## 📌 Resumen de Archivos Modificados

| Archivo | Cambios |
|---------|---------|
| `script.js` | + `actualizarContadorCarrito()` + Llamada en `DOMContentLoaded` |
| `carrito.js` | + 3 llamadas a `actualizarContadorCarrito()` en funciones clave |
| Otros | Sin cambios necesarios |

---

🚀 **¡Listo para probar!**
