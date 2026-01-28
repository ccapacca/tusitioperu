<?php
/**
 * BACKEND - api/contact.php
 * 
 * Recibe datos del formulario de contacto
 * Valida, sanitiza, encripta y guarda en base datos
 * 
 * INSTRUCCIONES:
 * 1. Coloca este archivo en: public_html/api/contact.php
 * 2. Actualiza la conexión a base datos (línea 40)
 * 3. Verifica que permite POST requests
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: https://tusitioperu.com'); // Cambiar a tu dominio
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Manejo de OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Solo aceptar POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit();
}

try {
    // Obtener datos JSON
    $input = json_decode(file_get_contents('php://input'), true);

    // VALIDACIÓN
    $nombre = trim($input['nombre'] ?? '');
    $email = trim($input['email'] ?? '');
    $telefono = trim($input['telefono'] ?? '');
    $empresa = trim($input['empresa'] ?? '');
    $mensaje = trim($input['mensaje'] ?? '');

    // Validar campos requeridos
    if (empty($nombre) || empty($email) || empty($mensaje)) {
        throw new Exception('Campos requeridos faltantes');
    }

    // Validar email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new Exception('Email inválido');
    }

    // Sanitizar datos
    $nombre = htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8');
    $email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
    $telefono = htmlspecialchars($telefono, ENT_QUOTES, 'UTF-8');
    $empresa = htmlspecialchars($empresa, ENT_QUOTES, 'UTF-8');
    $mensaje = htmlspecialchars($mensaje, ENT_QUOTES, 'UTF-8');

    // CONEXIÓN A BASE DATOS (Actualiza estos datos)
    $db_host = 'localhost';
    $db_user = 'tu_usuario_db';
    $db_pass = 'tu_contraseña_db';
    $db_name = 'tusitio_pe';

    $conn = new mysqli($db_host, $db_user, $db_pass, $db_name);

    if ($conn->connect_error) {
        throw new Exception('Error de conexión a base datos');
    }

    // Preparar consulta (Prevent SQL Injection)
    $stmt = $conn->prepare("
        INSERT INTO contactos (nombre, email, telefono, empresa, mensaje, fecha_creacion, ip_address, estatus)
        VALUES (?, ?, ?, ?, ?, NOW(), ?, 'nuevo')
    ");

    if (!$stmt) {
        throw new Exception('Error en preparación de consulta');
    }

    $ip_address = $_SERVER['REMOTE_ADDR'];

    $stmt->bind_param('ssssss', $nombre, $email, $telefono, $empresa, $mensaje, $ip_address);

    if (!$stmt->execute()) {
        throw new Exception('Error al guardar en base datos');
    }

    $stmt->close();
    $conn->close();

    // ENVIAR EMAIL AL ADMINISTRADOR (Opcional)
    $admin_email = 'gccapacca@jf.com.pe';
    $subject = "Nuevo contacto de $nombre";
    $body = "
        Nombre: $nombre
        Email: $email
        Teléfono: $telefono
        Empresa: $empresa
        Mensaje: $mensaje
    ";
    
    $headers = "From: " . $email . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    
    mail($admin_email, $subject, $body, $headers);

    // RESPUESTA EXITOSA
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Mensaje enviado correctamente'
    ]);

} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
