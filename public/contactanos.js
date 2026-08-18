
document.getElementById('formulario-contacto').addEventListener('submit', async (e) => {
    e.preventDefault(); 

    const datos = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        asunto: document.getElementById('asunto').value,
        mensaje: document.getElementById('mensaje').value
    };

    try {
        const respuesta = await fetch('/api/mensajes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();
        
        if (resultado.success) {
            // Reemplaza el formulario con la pantalla de éxito idéntica a YoungLA
            const cajaFormulario = document.querySelector('.contacto-formulario-caja');

            cajaFormulario.innerHTML = `
                <h2 class="contacto-titulo">Contactanos</h2>
                <hr class="contacto-divisor">
                <div class="contacto-exito-caja">
                    <div class="contacto-check-icono">✓</div>
                    <h3 class="contacto-exito-titulo">¡Tu solicitud fue enviada!</h3>
                    <p class="contacto-exito-texto">Nos pondremos en contacto contigo a través de tu correo electrónico pronto.</p>
                    <button type="button" class="contacto-btn-enlace" onclick="location.reload();">Enviar otro mensaje</button>
                </div>
            `;
            
            // Refresca la bandeja de admin automáticamente abajo
            if (typeof cargarMensajes === 'function') {
                cargarMensajes();
            }

        } else {
            alert("Error al guardar el mensaje: " + resultado.message);
        }
    } catch (error) {
        console.error("Error al conectar con el servidor:", error);
        alert("Lo sentimos, no pudimos conectar con el servidor.");
    }
});

// Función para cargar los mensajes en la bandeja de administración
async function cargarMensajes() {
    try {
        const respuesta = await fetch('/api/mensajes');
        const mensajes = await respuesta.json();
        
        const contenedor = document.getElementById('lista-mensajes');
        if (contenedor) {
            contenedor.innerHTML = mensajes.map(m => `
                <div class="contacto-tarjeta-mensaje">
                    <strong>De:</strong> ${m.nombre} (${m.email})<br>
                    <strong>Asunto:</strong> ${m.asunto}<br>
                    <strong>Mensaje:</strong> ${m.mensaje}
                </div>
            `).join('');
        }
    } catch (error) {
        console.error("Error al cargar los mensajes:", error);
    }
}

// Carga los mensajes automáticamente al abrir la página
document.addEventListener('DOMContentLoaded', () => {
    if (typeof cargarMensajes === 'function') {
        cargarMensajes();
    }
});
