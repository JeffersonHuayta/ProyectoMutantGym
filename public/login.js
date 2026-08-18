document.addEventListener('DOMContentLoaded', () => {
    const panelAuth = document.getElementById('panel-auth');
    if (!panelAuth) return; // Seguridad para páginas que no tengan el panel

    const cerrarPanelBtn = document.getElementById('cerrarPanel');
    const formularioAuth = document.getElementById('formulario-auth');
    const vistaExitoRegistro = document.getElementById('vista-exito-registro');
    const btnIrLogin = document.getElementById('btn-ir-login');
    const piePanelAuth = document.getElementById('pie-panel-auth');
    
    const titulo = document.getElementById('titulo');
    const subtitulo = document.getElementById('subtitulo');
    
    const divNombre = document.getElementById('div-nombre');
    const inputNombre = document.getElementById('input-nombre');
    const divConfirmar = document.getElementById('div-confirmar');
    const inputConfirmar = document.getElementById('input-confirmar');
    const divTerminos = document.getElementById('div-terminos');
    const inputTerminos = document.getElementById('input-terminos');
    
    const btnSubmit = document.getElementById('btn-submit');
    const textoAlternar = document.getElementById('texto-alternar');
    const linkAlternar = document.getElementById('link-alternar');
    const mensajeError = document.getElementById('mensaje-error');

    let esLogin = true; // Predeterminado en Modo Login

    window.abrirPanel = function(esInicioSesion = true) {
        esLogin = esInicioSesion;
        if (formularioAuth) formularioAuth.style.display = 'block';
        if (vistaExitoRegistro) vistaExitoRegistro.style.display = 'none';
        if (piePanelAuth) piePanelAuth.style.display = 'block';

        actualizarPantalla();
        panelAuth.classList.add('activo');
        if (mensajeError) mensajeError.textContent = '';
        if (formularioAuth) formularioAuth.reset();
    };

    function cerrarPanel() {
        panelAuth.classList.remove('activo');
    }

    if (cerrarPanelBtn) cerrarPanelBtn.addEventListener('click', cerrarPanel);
    panelAuth.addEventListener('click', (e) => { if (e.target === panelAuth) cerrarPanel(); });

    function cambiarModo() {
        esLogin = !esLogin;
        if (formularioAuth) formularioAuth.style.display = 'block';
        if (vistaExitoRegistro) vistaExitoRegistro.style.display = 'none';
        if (piePanelAuth) piePanelAuth.style.display = 'block';
        actualizarPantalla();
        if (mensajeError) mensajeError.textContent = '';
    }

    if (linkAlternar) linkAlternar.addEventListener('click', cambiarModo);

    function actualizarPantalla() {
        if (!titulo) return;
        if (esLogin) {
            titulo.textContent = 'INICIAR SESIÓN';
            if (subtitulo) subtitulo.textContent = 'Bienvenido de vuelta a MUTANT GYM.';
            if (divNombre) divNombre.style.display = 'none';
            if (inputNombre) inputNombre.removeAttribute('required');
            if (divConfirmar) divConfirmar.style.display = 'none';
            if (inputConfirmar) inputConfirmar.removeAttribute('required');
            if (divTerminos) divTerminos.style.display = 'none';
            if (inputTerminos) inputTerminos.removeAttribute('required');
            if (btnSubmit) btnSubmit.textContent = 'ENTRAR';
            if (textoAlternar) textoAlternar.innerHTML = '¿No tienes cuenta? <span id="link-alternar">Regístrate</span>';
        } else {
            titulo.textContent = 'CREAR CUENTA';
            if (subtitulo) subtitulo.textContent = 'Únete a miles de atletas MUTANT. Es gratis.';
            if (divNombre) divNombre.style.display = 'block';
            if (inputNombre) inputNombre.setAttribute('required', 'true');
            if (divConfirmar) divConfirmar.style.display = 'block';
            if (inputConfirmar) inputConfirmar.setAttribute('required', 'true');
            if (divTerminos) divTerminos.style.display = 'block';
            if (inputTerminos) inputTerminos.setAttribute('required', 'true');
            if (btnSubmit) btnSubmit.textContent = 'REGISTRARSE';
            if (textoAlternar) textoAlternar.innerHTML = '¿Ya tienes cuenta? <span id="link-alternar">Inicia sesión</span>';
        }
        
        const nuevoLink = document.getElementById('link-alternar');
        if (nuevoLink) nuevoLink.addEventListener('click', cambiarModo);
    }

    actualizarPantalla();

    // Envío del Formulario (Registro o Login)
    if (formularioAuth) {
        formularioAuth.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const correo = document.getElementById('input-correo').value;
            const password = document.getElementById('input-pass').value;
            const nombre = inputNombre ? inputNombre.value : '';

            if (!esLogin && inputConfirmar) {
                const confirmarPass = inputConfirmar.value;
                if (password !== confirmarPass) {
                    if (mensajeError) mensajeError.textContent = 'Las contraseñas no coinciden.';
                    return;
                }
            }

            if (mensajeError) mensajeError.textContent = '';
            const endpoint = esLogin ? '/api/login' : '/api/registro';
            const payload = esLogin ? { correo, password } : { nombre, correo, password };

            try {
                const respuesta = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const datos = await respuesta.json();

                if (respuesta.ok && datos.success) {
                    if (!esLogin) {
                        formularioAuth.style.display = 'none';
                        if (piePanelAuth) piePanelAuth.style.display = 'none';
                        if (vistaExitoRegistro) vistaExitoRegistro.style.display = 'flex';
                    } else {
                        localStorage.setItem('usuarioLogueado', datos.usuario.nombre);
                        cerrarPanel();
                        window.location.reload(); 
                    }
                } else {
                    if (mensajeError) mensajeError.textContent = datos.message || 'Error en la autenticación.';
                }
            } catch (error) {
                if (mensajeError) mensajeError.textContent = 'No se pudo conectar con el servidor.';
            }
        });
    }

    // Botón para regresar al login desde la pantalla de éxito
    if (btnIrLogin) {
        btnIrLogin.addEventListener('click', (e) => {
            e.preventDefault();
            vistaExitoRegistro.style.display = 'none';
            if (piePanelAuth) piePanelAuth.style.display = 'block';
            abrirPanel(true);
        });
    }

    // Control del icono del header y sesiones
    const usuarioLogueado = localStorage.getItem('usuarioLogueado');
    const menuDesplegableLogin = document.getElementById('menu-desplegable-login');
    const opcionCerrarSesionLogin = document.getElementById('opcion-cerrar-sesion-login');
    const opcionPerfilLogin = document.getElementById('opcion-perfil-login');
    const contenedorBtnLogin = document.querySelector('.contenedor-btn-login');
    const iconoUsuarioHeader = document.getElementById('icono-usuario-header');

    // Vínculo directo del clic en el icono del header
    if (iconoUsuarioHeader) {
        iconoUsuarioHeader.addEventListener('click', (evento) => {
            evento.preventDefault();
            const usuarioActual = localStorage.getItem('usuarioLogueado');
            
            if (usuarioActual) {
                if (menuDesplegableLogin) {
                    menuDesplegableLogin.classList.toggle('activo-menu-login');
                }
            } else {
                abrirPanel(true); // ¡Abre el panel flotante!
            }
        });
    }

    if (usuarioLogueado) {
        if (opcionCerrarSesionLogin) {
            opcionCerrarSesionLogin.addEventListener('click', () => {
                if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
                    localStorage.removeItem('usuarioLogueado');
                    window.location.reload();
                }
            });
        }

        if (opcionPerfilLogin) {
            opcionPerfilLogin.addEventListener('click', (evento) => {
                evento.preventDefault();
                alert(`Panel de Usuario:\n- Nombre: ${usuarioLogueado}\n- Estado: Conectado en MUTANT GYM`);
                if (menuDesplegableLogin) {
                    menuDesplegableLogin.classList.remove('activo-menu-login');
                }
            });
        }

        window.addEventListener('click', (evento) => {
            if (contenedorBtnLogin && !contenedorBtnLogin.contains(evento.target)) {
                if (menuDesplegableLogin) {
                    menuDesplegableLogin.classList.remove('activo-menu-login');
                }
            }
        });

    } else {
        if (menuDesplegableLogin) {
            menuDesplegableLogin.style.display = 'none';
        }
    }

    // Funcionalidad de Mostrar / Ocultar Contraseña (Iconos de Ojo)
    const inputPass = document.getElementById('input-pass');
    const togglePass = document.getElementById('toggle-pass');
    const inputConfirmPass = document.getElementById('input-confirmar');
    const toggleConfirmar = document.getElementById('toggle-confirmar');

    if (togglePass && inputPass) {
        togglePass.addEventListener('click', () => {
            if (inputPass.type === 'password') {
                inputPass.type = 'text';
                togglePass.textContent = 'visibility_off';
            } else {
                inputPass.type = 'password';
                togglePass.textContent = 'visibility';
            }
        });
    }

    if (toggleConfirmar && inputConfirmPass) {
        toggleConfirmar.addEventListener('click', () => {
            if (inputConfirmPass.type === 'password') {
                inputConfirmPass.type = 'text';
                toggleConfirmar.textContent = 'visibility_off';
            } else {
                inputConfirmPass.type = 'password';
                toggleConfirmar.textContent = 'visibility';
            }
        });
    }
});