<?php
header("Content-Type: application/json");
include "../../conexion.php";

$sql = "SELECT id_categoria, nombre_categoria FROM categorias ORDER BY nombre_categoria";
$result = mysqli_query($conn, $sql);

$data = [];
while ($row = mysqli_fetch_assoc($result)) {
    $data[] = $row;
}

echo json_encode($data);
mysqli_close($conn);
?>