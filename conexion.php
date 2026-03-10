<?php
$usuario     = "root";
$password    = "";
$servidor    = "localhost";
$baseDeDatos = "MusicGallery";

// Conexión al servidor
$conexion = mysqli_connect($servidor, $usuario, $password) or die ("No se puede conectar al servidor, revisar la contraseña o usuario");

// Conexión a la base de datos
$bd = mysqli_select_db($conexion, $baseDeDatos)
or die ("No se ha establecido el acceso a la base de datos");
?>
