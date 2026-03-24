<?php
header("Content-Type: application/json");
include "../../conexion.php";

$data = json_decode(file_get_contents("php://input"), true);

$codigo      = mysqli_real_escape_string($conn, $data['codigo'] ?? '');
$nombre      = mysqli_real_escape_string($conn, $data['nombre'] ?? '');
$detalle     = mysqli_real_escape_string($conn, $data['detalle'] ?? '');
$id_categoria = (int)($data['id_categoria'] ?? 0);

$sql = "UPDATE peliculas 
        SET nombre = '$nombre', 
            detalle = '$detalle', 
            id_categoria = $id_categoria 
        WHERE codigo = '$codigo'";

if (mysqli_query($conn, $sql) && mysqli_affected_rows($conn) > 0) {
    echo json_encode(['success' => true, 'message' => 'Película actualizada']);
} else {
    echo json_encode(['success' => false, 'message' => 'No se pudo actualizar']);
}
mysqli_close($conn);
?>