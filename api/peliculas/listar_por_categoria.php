<?php
header("Content-Type: application/json");
include "../../conexion.php";

$data = json_decode(file_get_contents("php://input"), true);
$id_categoria = (int)($data['id_categoria'] ?? 0);

if ($id_categoria <= 0) {
    echo json_encode([]);
    exit;
}

$sql = "SELECT codigo, nombre, detalle 
        FROM peliculas 
        WHERE id_categoria = $id_categoria 
        ORDER BY nombre";

$result = mysqli_query($conn, $sql);
$data = [];
while ($row = mysqli_fetch_assoc($result)) {
    $data[] = $row;
}

echo json_encode($data);
mysqli_close($conn);
?>