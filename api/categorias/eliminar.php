<?php
header("Content-Type: application/json");
include "../../conexion.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = (int)($data['id_categoria'] ?? 0);

if ($id <= 0) {
    echo json_encode(['success' => false, 'message' => 'ID inválido']);
    exit;
}

// Verificar si tiene películas
$check = mysqli_query($conn, "SELECT COUNT(*) as total FROM peliculas WHERE id_categoria = $id");
$row = mysqli_fetch_assoc($check);

if ($row['total'] > 0) {
    echo json_encode(['success' => false, 'message' => 'No se puede eliminar: esta categoría tiene películas asociadas']);
    exit;
}

$sql = "DELETE FROM categorias WHERE id_categoria = $id";
if (mysqli_query($conn, $sql)) {
    echo json_encode(['success' => true, 'message' => 'Categoría eliminada correctamente']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al eliminar']);
}
mysqli_close($conn);
?>