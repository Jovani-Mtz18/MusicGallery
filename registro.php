<?php
include 'conexion.php';

$nombre     = $_POST['Nombre'];
$email      = $_POST['Email'];
$contrasena = $_POST['Contrasena'];

$consulta = mysqli_query($conexion, "INSERT INTO usuarios (nombre, email, contrasena) 
            VALUES ('$nombre', '$email', '$contrasena')");

if (!$consulta) {
    echo "Error al realizar un registro";
} else {
    require("Login.html");
}

mysqli_close($conexion);
?>
