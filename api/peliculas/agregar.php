<?php
header("Content-Type: application/json");
include "../../conexion.php";

$data = json_decode(file_get_contents("php://input"), true);

$codigo      = mysqli_real_escape_string($conn, $data['codigo'] ?? '');
$nombre      = mysqli_real_escape_string($conn, $data['nombre'] ?? '');
$detalle     = mysqli_real_escape_string($conn, $data['detalle'] ?? '');
$id_categoria = (int)($data['id_categoria'] ?? 0);

if (empty($codigo) || empty($nombre) || $id_categoria <= 0) {
    echo json_encode(['success' => false, 'message' => 'Faltan datos obligatorios']);
    exit;
}

// Verificar si el código ya existe
$check = mysqli_query($conn, "SELECT codigo FROM peliculas WHERE codigo = '$codigo'");
if (mysqli_num_rows($check) > 0) {
    echo json_encode(['success' => false, 'message' => 'El código ya existe']);
    exit;
}

$sql = "INSERT INTO peliculas (codigo, nombre, detalle, id_categoria) 
        VALUES ('$codigo', '$nombre', '$detalle', $id_categoria)";

if (mysqli_query($conn, $sql)) {
    echo json_encode(['success' => true, 'message' => 'Película agregada correctamente']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al agregar la película']);
}
mysqli_close($conn);
?>