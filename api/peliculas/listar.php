<?php
header("Content-Type: application/json");
include "../../conexion.php";

$sql = "SELECT p.codigo, p.nombre, p.detalle, p.id_categoria, c.nombre_categoria 
        FROM peliculas p 
        LEFT JOIN categorias c ON p.id_categoria = c.id_categoria 
        ORDER BY p.codigo";

$result = mysqli_query($conn, $sql);
$data = [];
while ($row = mysqli_fetch_assoc($result)) {
    $data[] = $row;
}

echo json_encode($data);
mysqli_close($conn);
?>