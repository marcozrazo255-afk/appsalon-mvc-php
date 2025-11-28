<?php

// Protege las constantes: solo se definen si DB_HOST aún no existe.
if (!defined('DB_HOST')) {
    define('DB_HOST', 'localhost');
    define('DB_USER', 'root');
    define('DB_PASS', '1234567');    // O la contraseña que encontraste en phpMyAdmin
    define('DB_NAME', 'AppSalon');
}

// Verifica la conexión
$db = mysqli_connect(DB_HOST, DB_USER, DB_PASS, DB_NAME);

// Manejo de errores (solo se ejecuta si la conexión falló)
if (!$db) {
    echo "Error en la conexión a MySQL.";
    echo "Error: " . mysqli_connect_error();
    exit;
}

// Configuración del Charset (solo se ejecuta si $db existe)
$db->set_charset("utf8");

// Nota: Revisa que el resto del archivo sea correcto