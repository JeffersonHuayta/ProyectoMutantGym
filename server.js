const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// 1. Configurar Express para servir los archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Ruta explícita para cargar el index.html de inmediato desde la carpeta 'public'
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 2. Conectarse a la base de datos SQLite (crea el archivo 'tienda.db' automáticamente si no existe)
const dbPath = path.resolve(__dirname, 'tienda.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
    console.error('Error al conectar con la base de datos:', err.message);
  } else {
    console.log('Conectado exitosamente a la base de datos SQLite.');
  }
});

// 3. Crear la tabla de productos e insertar varios tipos de prendas organizadas por categorías
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    precio REAL NOT NULL,
    imagen TEXT NOT NULL,
    categoria TEXT NOT NULL,
    genero TEXT NOT NULL,
    destacado BOOLEAN DEFAULT FALSE
  )`, (err) => {
    if (!err) {
      // Verificar si la tabla está vacía para insertar los productos iniciales
      db.get("SELECT COUNT(*) as count FROM productos", (err, row) => {
        if (row && row.count === 0) {
          const stmt = db.prepare("INSERT INTO productos (nombre, precio, imagen, categoria, genero, destacado) VALUES (?, ?, ?, ?, ?, ?)");
          
          // --- POLERAS (poleras) ---
          stmt.run("Naruto Oversize Hoodie", 65.00, "imgs/poleras/polera1.jpg", "polera", "masculino", true);
          stmt.run("Itachi Cloud Sweatshirt", 90.00, "imgs/poleras/polera2.jpg", "polera", "masculino", true);
          stmt.run("Naruto Cloud Sweatshirt", 70.00, "imgs/poleras/polera3.jpg", "polera", "masculino", false);
          stmt.run("Oversize  Sweatshirt", 70.00, "imgs/poleras/polera4.jpg", "polera", "masculino", false);
          stmt.run("Sudadera Cloud Sweatshirt", 75.00, "imgs/poleras/polera5.jpg", "polera", "masculino", true);
          stmt.run("Oversize Cloud Sweatshirt", 80.00, "imgs/poleras/polera6.jpg", "polera", "masculino", false);
          stmt.run("Sudadera Cloud Sweatshirt", 95.00, "imgs/poleras/polera7.jpg", "polera", "masculino", true);
          stmt.run("Sudadera Cloud Sweatshirt", 70.00, "imgs/poleras/polera8.jpg", "polera", "masculino", false);
          // --- POLOS / CAMISETAS (camisas) ---
          stmt.run("Naruto Artwork Tee", 44.00, "imgs/camisas/camisa1.jpg", "camisa", "masculino", true);
          stmt.run("Akatsuki Graphic Tee", 55.00, "imgs/camisas/camisa2.jpg", "camisa", "masculino", false);
          stmt.run("Akatsuki Graphic Tee", 65.00, "imgs/camisas/camisa3.jpg", "camisa", "masculino", false);
          stmt.run("Akatsuki Graphic Tee", 45.00, "imgs/camisas/camisa4.jpg", "camisa", "masculino", false);
          stmt.run("Akatsuki Graphic Tee", 40.00, "imgs/camisas/camisa5.jpg", "camisa", "masculino", true);
          stmt.run("Akatsuki Graphic Tee", 45.00, "imgs/camisas/camisa6.jpg", "camisa", "masculino", false);
          stmt.run("Akatsuki Graphic Tee", 55.00, "imgs/camisas/camisa7.jpg", "camisa", "masculino", false);
          stmt.run("Akatsuki Graphic Tee", 45.00, "imgs/camisas/camisa8.jpg", "camisa", "masculino", false);

                          // --- PRENDAS DE MUJER ---
          // --- TOPS (MUJER) ---
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top1.jpg", "top", "femenino", false);
          stmt.run("Top Corta Rose", 50.00, "imgs/tops/top2.jpg", "top", "femenino", false);
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top3.jpg", "top", "femenino", false);
          stmt.run("Sudadera Corta Rose", 60.00, "imgs/tops/top4.jpg", "top", "femenino", false);
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top5.jpg", "top", "femenino", true);
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top6.jpg", "top", "femenino", false);
          stmt.run("Top Corta Rose", 50.00, "imgs/tops/top7.jpg", "top", "femenino", false);
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top8.jpg", "top", "femenino", false);


          // LEGGINS (MUJER)
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/joggers/jogger1.jpg", "jogger", "femenino", true);
          stmt.run("Jogger Esencial Mujer", 48.00, "imgs/joggers/jogger2.jpg", "jogger", "femenino", true);
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/joggers/jogger3.jpg", "jogger", "femenino", false);
          stmt.run("Jogger Esencial Mujer", 48.00, "imgs/joggers/jogger4.jpg", "jogger", "femenino", true);
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/joggers/jogger5.jpg", "jogger", "femenino", true);
          stmt.run("Jogger Esencial Mujer", 48.00, "imgs/joggers/jogger6.jpg", "jogger", "femenino", false);
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/joggers/jogger7.jpg", "jogger", "femenino", false);
          stmt.run("Jogger Esencial Mujer", 48.00, "imgs/joggers/jogger8.jpg", "jogger", "femenino", false);

          
          stmt.finalize();
          console.log("Tipos de prendas iniciales insertados en la base de datos.");
        }
      });
    }
  });


  // CREACION TABLA MENSAJES
  db.run(`CREATE TABLE IF NOT EXISTS mensajes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    email TEXT NOT NULL,
    asunto TEXT NOT NULL,
    mensaje TEXT NOT NULL,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
    if (err) {
      console.error("Error al crear la tabla mensajes:", err.message);
    } else {
      console.log("Tabla de mensajes lista.");
    }
  });
});
// CREACION TABLA USUARIOS

// NUEVA: Tabla de usuarios para el Login / Registro
    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        correo TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL
    )`, (err) => {
        if (err) {
            console.error("Error al crear la tabla usuarios:", err.message);
        } else {
            console.log("Tabla 'usuarios' lista o verificada correctamente.");
        }
    });
// 4. Ruta API Universal para filtrar por género, categoría o destacado
app.get('/api/productos', (req, res) => {
    const { genero, categoria, destacado } = req.query; // 1. Añadimos 'destacado' aquí
    let query = "SELECT * FROM productos WHERE 1=1";
    let params = [];

    if (genero) {
        query += " AND genero = ?";
        params.push(genero);
    }
    if (categoria) {
        query += " AND categoria = ?";
        params.push(categoria);
    }
    
    // 2. Añadimos este bloque para filtrar por destacado si el botón lo solicita
    if (destacado !== undefined && destacado !== '') {
        query += " AND destacado = ?";
        params.push(Number(destacado));
    }

    db.all(query, params, (err, rows) => {
        if (err) {
            console.error("Error SQL:", err.message);
            return res.status(500).json({ error: err.message });
        }
        res.json(rows); // Devuelve siempre un arreglo plano
    });
});
// 1. Guardar mensaje de contacto
app.post('/api/mensajes', (req, res) => {
    const { nombre, email, asunto, mensaje } = req.body;
    
    if (!nombre || !email || !asunto || !mensaje) {
        return res.status(400).json({ success: false, message: "Todos los campos son obligatorios." });
    }

    const query = `INSERT INTO mensajes (nombre, email, asunto, mensaje) VALUES (?, ?, ?, ?)`;
    db.run(query, [nombre, email, asunto, mensaje], function(err) {
        if (err) {
            return res.status(500).json({ success: false, message: "Error al guardar el mensaje." });
        }
        res.json({ success: true, message: "¡Mensaje enviado con éxito!", id: this.lastID });
    });
});

// 2. Obtener lista de mensajes (para visualizarlos)
app.get('/api/mensajes', (req, res) => {
    db.all("SELECT * FROM mensajes ORDER BY id DESC", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});



// Endpoint para INICIAR SESIÓN
app.post('/api/login', (req, res) => {
    const { correo, password } = req.body;

    // Aquí validas contra tu base de datos (ejemplo básico)
    // Si los datos son correctos:
    res.json({
        success: true,
        usuario: {
            nombre: "Nombre del Usuario" // Esto se guardará en el localStorage
        }
    });

    // Si hay error:
    // res.status(401).json({ success: false, message: 'Correo o contraseña incorrectos.' });
});

// Endpoint para REGISTRO
app.post('/api/registro', (req, res) => {
    const { nombre, correo, password } = req.body;

    // Aquí guardas el nuevo usuario en tu base de datos
    // Si el registro es exitoso:
    res.json({
        success: true,
        message: '¡Usuario registrado con éxito!'
    });

    // Si ocurre un error (ej. correo ya existe):
    // res.status(400).json({ success: false, message: 'El correo ya está registrado.' });
});

// 5. Iniciar el servidor local en el puerto 3000
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});