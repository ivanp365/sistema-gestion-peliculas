<?php
$conn = mysqli_connect("localhost", "root", "", "proy");

if (!$conn) {
    die("Error de conexión: " . mysqli_connect_error());
}

mysqli_set_charset($conn, "utf8");
?>