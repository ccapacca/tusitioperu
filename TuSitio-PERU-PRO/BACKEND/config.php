<?php
/**
 * BACKEND - config.php
 * 
 * Archivo de configuración centralizado
 * NUNCA compartir este archivo en repositorio público
 */

// BASE DATOS
define('DB_HOST', 'localhost');
define('DB_USER', 'tu_usuario_db'); // Cambiar
define('DB_PASS', 'tu_contraseña_db'); // Cambiar
define('DB_NAME', 'tusitio_pe');

// SEGURIDAD
define('JWT_SECRET', 'tu_secret_key_muy_largo_y_seguro'); // Cambiar a algo seguro
define('SITE_URL', 'https://tusitioperu.com'); // Cambiar a tu dominio

// EMAILS
define('ADMIN_EMAIL', 'gccapacca@jf.com.pe');
define('SITE_NAME', 'TU SITIO PERU');

// CORS
define('ALLOWED_ORIGINS', [
    'https://tusitioperu.com',
    'https://www.tusitioperu.com',
    'http://localhost:3000' // Para desarrollo
]);

// RUTAS
define('UPLOADS_DIR', __DIR__ . '/uploads/');
define('LOGS_DIR', __DIR__ . '/logs/');

// CREAR DIRECTORIOS SI NO EXISTEN
if (!is_dir(UPLOADS_DIR)) {
    mkdir(UPLOADS_DIR, 0755, true);
}
if (!is_dir(LOGS_DIR)) {
    mkdir(LOGS_DIR, 0755, true);
}

// FUNCIÓN DE CONEXIÓN A BD
function getDBConnection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    if ($conn->connect_error) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Error de base datos']);
        exit();
    }
    
    $conn->set_charset("utf8mb4");
    return $conn;
}

// VERIFICAR CORS
function checkCORS() {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    
    if (in_array($origin, ALLOWED_ORIGINS)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        return true;
    }
    
    return false;
}

// FUNCIÓN DE LOGGING
function logAction($action, $details = '') {
    $log_file = LOGS_DIR . date('Y-m-d') . '.log';
    $message = date('Y-m-d H:i:s') . " | " . $action . " | " . $details . PHP_EOL;
    file_put_contents($log_file, $message, FILE_APPEND);
}

?>
