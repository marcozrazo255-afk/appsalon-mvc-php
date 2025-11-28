<?php

// CAMBIA ESTA LÍNEA si usa solo 'require' o 'include'
require_once 'funciones.php';
// Asegúrate de que todas las demás inclusiones sean 'require_once' también
require_once 'database.php';
require __DIR__ . '/../vendor/autoload.php';

// Conectarnos a la base de datos
use Model\ActiveRecord;

require __DIR__ . '/../vendor/autoload.php';
$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->safeLoad();

require 'funciones.php';
require 'database.php';

ActiveRecord::setDB($db);
