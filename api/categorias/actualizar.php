<?php
header("Content-Type: application/json");
include "../../conexion.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = (int)($data['id_categoria'] ?? 0);
$nombre = mysqli_real_escape_string($conn, $data['nombre_categoria'] ?? '');

if ($id <= 0 || empty($nombre)) {
    echo json_encode(['success' => false, 'message' => 'Datos incompletos']);
    exit;
}

$sql = "UPDATE categorias SET nombre_categoria = '$nombre' WHERE id_categoria = $id";
if (mysqli_query($conn, $sql) && mysqli_affected_rows($conn) > 0) {
    echo json_encode(['success' => true, 'message' => 'Categoría actualizada']);
} else {
    echo json_encode(['success' => false, 'message' => 'No se pudo actualizar']);
}
mysqli_close($conn);
?>