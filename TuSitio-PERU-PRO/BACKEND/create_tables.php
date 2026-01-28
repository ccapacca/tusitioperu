<?php
/**
 * BACKEND - create_tables.php
 * 
 * Script para crear las tablas en la base datos
 * 
 * INSTRUCCIONES:
 * 1. Accede a: https://tusitio-peru.com/create_tables.php
 * 2. Ejecuta (una sola vez)
 * 3. Elimina este archivo después
 * 4. NUNCA dejes este archivo en producción
 */

$db_host = 'localhost';
$db_user = 'tu_usuario_db';
$db_pass = 'tu_contraseña_db';
$db_name = 'tusitio_pe';

$conn = new mysqli($db_host, $db_user, $db_pass, $db_name);

if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

// Crear tabla de contactos
$sql_contactos = "
CREATE TABLE IF NOT EXISTS contactos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    empresa VARCHAR(100),
    mensaje LONGTEXT NOT NULL,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45),
    estatus VARCHAR(20) DEFAULT 'nuevo',
    INDEX idx_email (email),
    INDEX idx_fecha (fecha_creacion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
";

// Crear tabla de usuarios admin
$sql_usuarios = "
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    rol VARCHAR(20) DEFAULT 'admin',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_ultimo_acceso DATETIME,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
";

// Crear tabla de proyectos
$sql_proyectos = "
CREATE TABLE IF NOT EXISTS proyectos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    descripcion LONGTEXT,
    categoria VARCHAR(50),
    imagen_url VARCHAR(255),
    enlace_url VARCHAR(255),
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion DATETIME ON UPDATE CURRENT_TIMESTAMP,
    orden INT DEFAULT 0,
    publicado BOOLEAN DEFAULT TRUE,
    INDEX idx_categoria (categoria),
    INDEX idx_orden (orden)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
";

// Crear tabla de blog posts
$sql_posts = "
CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    contenido LONGTEXT NOT NULL,
    extracto TEXT,
    autor VARCHAR(100),
    categoria VARCHAR(50),
    etiquetas VARCHAR(255),
    imagen_url VARCHAR(255),
    fecha_publicacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion DATETIME ON UPDATE CURRENT_TIMESTAMP,
    publicado BOOLEAN DEFAULT FALSE,
    vistas INT DEFAULT 0,
    INDEX idx_slug (slug),
    INDEX idx_categoria (categoria),
    INDEX idx_publicado (publicado)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
";

// Ejecutar queries
if ($conn->query($sql_contactos) === TRUE) {
    echo "✓ Tabla 'contactos' creada<br>";
} else {
    echo "✗ Error en 'contactos': " . $conn->error . "<br>";
}

if ($conn->query($sql_usuarios) === TRUE) {
    echo "✓ Tabla 'usuarios' creada<br>";
} else {
    echo "✗ Error en 'usuarios': " . $conn->error . "<br>";
}

if ($conn->query($sql_proyectos) === TRUE) {
    echo "✓ Tabla 'proyectos' creada<br>";
} else {
    echo "✗ Error en 'proyectos': " . $conn->error . "<br>";
}

if ($conn->query($sql_posts) === TRUE) {
    echo "✓ Tabla 'posts' creada<br>";
} else {
    echo "✗ Error en 'posts': " . $conn->error . "<br>";
}

// Insertar usuario admin de ejemplo
$nombre_admin = 'Admin';
$email_admin = 'gccapacca@jf.com.pe';
$password_admin = password_hash('cambia_esto_por_una_password_segura', PASSWORD_BCRYPT);

$sql_insert = "
INSERT INTO usuarios (nombre, email, password_hash, rol) 
VALUES (?, ?, ?, 'admin')
ON DUPLICATE KEY UPDATE id=id;
";

$stmt = $conn->prepare($sql_insert);
$stmt->bind_param('sss', $nombre_admin, $email_admin, $password_admin);

if ($stmt->execute()) {
    echo "✓ Usuario admin creado<br>";
} else {
    echo "✗ Error al crear usuario: " . $stmt->error . "<br>";
}

echo "<br><br><strong>⚠️ IMPORTANTE: Elimina este archivo después de ejecutarlo</strong>";

$conn->close();
?>
