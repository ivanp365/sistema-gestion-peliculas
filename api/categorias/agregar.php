<?php
header("Content-Type: application/json");
include "../../conexion.php";

$data = json_decode(file_get_contents("php://input"), true);
$nombre = mysqli_real_escape_string($conn, $data['nombre_categoria'] ?? '');

if (empty($nombre)) {
    echo json_encode(['success' => false, 'message' => 'El nombre de la categoría es obligatorio']);
    exit;
}

$sql = "INSERT INTO categorias (nombre_categoria) VALUES ('$nombre')";
if (mysqli_query($conn, $sql)) {
    echo json_encode(['success' => true, 'message' => 'Categoría agregada correctamente']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al agregar la categoría']);
}
mysqli_close($conn);
?>