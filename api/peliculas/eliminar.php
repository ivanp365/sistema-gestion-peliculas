<?php
header("Content-Type: application/json");
include "../../conexion.php";

$data = json_decode(file_get_contents("php://input"), true);
$codigo = mysqli_real_escape_string($conn, $data['codigo'] ?? '');

$sql = "DELETE FROM peliculas WHERE codigo = '$codigo'";
if (mysqli_query($conn, $sql) && mysqli_affected_rows($conn) > 0) {
    echo json_encode(['success' => true, 'message' => 'Película eliminada']);
} else {
    echo json_encode(['success' => false, 'message' => 'No se encontró la película']);
}
mysqli_close($conn);
?>