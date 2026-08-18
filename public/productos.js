window.cargarProductosDinamicos = async function(filtrosCustom = {}) {
    const contenedor = document.querySelector('.cuadricula-productos, #contenedorProductos');
    if (!contenedor) {
        console.error("❌ No se encontró el contenedor de productos en el HTML");
        return;
    }

    const url = new URL('/api/productos', window.location.origin);

    // 1. Leemos los filtros propios de la página actual (ej. data-categoria="polera" en subpáginas)
    const baseDataset = { ...contenedor.dataset };

    // 2. Si no pasamos filtros explícitamente, leemos el botón que esté marcado como .activo
    let filtrosExtra = filtrosCustom;
    if (Object.keys(filtrosExtra).length === 0) {
        const botonActivo = document.querySelector('.btn-pestaña.activo');
        if (botonActivo) {
            filtrosExtra = { ...botonActivo.dataset };
        }
    }

    // 3. Fusionamos ambos filtros (Subpágina + Botón seleccionado)
    const filtrosFinales = { ...baseDataset, ...filtrosExtra };

    // 4. Añadimos los parámetros a la URL de forma limpia
    for (const key in filtrosFinales) {
        if (filtrosFinales[key]) {
            url.searchParams.append(key, filtrosFinales[key]);
        }
    }

    console.log("Pidiendo a URL del servidor:", url.toString());

    try {
        const response = await fetch(url);
        
        // Si el servidor falla, leemos el texto del error para entenderlo en consola
        if (!response.ok) {
            throw new Error(`Error del servidor: ${response.status} ${response.statusText}`);
        }

        const productos = await response.json();

        contenedor.innerHTML = '';

        //  Verificamos que sea un arreglo antes de usar forEach
        if (!Array.isArray(productos) || productos.length === 0) {
            contenedor.innerHTML = '<p class="sin-productos" style="text-align:center; grid-column: 1/-1; padding: 30px; font-size: 16px; color: #777;">No hay productos disponibles para esta sección.</p>';
            return;
        }

        productos.forEach(prod => {
            const tarjeta = document.article ? document.createElement('article') : document.createElement('article');
            tarjeta.classList.add('tarjeta-producto');

            tarjeta.innerHTML = `
                <div class="contenedor-imagen">
                    <img src="${prod.imagen}" alt="${prod.nombre}">
                </div>
                <div class="cuerpo-producto">
                    <span class="nombre-marca">MUTANT</span>
                    <h3 class="nombre-producto">${prod.nombre}</h3>
                    <span class="precio-producto">$${Number(prod.precio).toFixed(2)}</span>
                    <button class="boton-carrito" onclick="agregarAlCarrito('${prod.id}', '${prod.nombre}', ${prod.precio}, '${prod.imagen}')">
                        Agregar al carrito
                    </button>
                </div>
            `;
            contenedor.appendChild(tarjeta);
        });
    } catch (err) {
        console.error("Error al cargar productos en vivo:", err);
        contenedor.innerHTML = '<p class="sin-productos" style="text-align:center; grid-column: 1/-1; padding: 30px; font-size: 16px; color: #c0392b;">Error al conectar con el servidor de productos.</p>';
    }
};

// ==========================================
// INICIALIZACIÓN Y EVENTOS DE CLICK
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Carga inicial al abrir la página
    window.cargarProductosDinamicos();

    // Eventos de clic para las pestañas 
    document.querySelectorAll('.btn-pestaña').forEach(boton => {
        boton.addEventListener('click', (e) => {
            // Quitamos la clase activo de todos y se la ponemos al clickeado (activa la animación)
            document.querySelectorAll('.btn-pestaña').forEach(b => b.classList.remove('activo'));
            e.currentTarget.classList.add('activo');
            
            // Extraemos los atributos data-* del botón y recargamos en vivo
            const filtrosBoton = { ...e.currentTarget.dataset };
            window.cargarProductosDinamicos(filtrosBoton);
        });
    });
});