<?php

// INICIO DE CORRECCIÓN: Protección para debuguear()
if (!function_exists('debuguear')) {
    function debuguear($variable) : string {
        echo "<pre>";
        var_dump($variable);
        echo "</pre>";
        exit;
    }
}
// FIN DE CORRECCIÓN para debuguear()

// INICIO DE CORRECCIÓN: Protección para s()
if (!function_exists('s')) {
    function s($html) : string {
        $s = htmlspecialchars($html);
        return $s;
    }
}
// FIN DE CORRECCIÓN para s()

// INICIO DE CORRECCIÓN: Protección para isAuth()
if (!function_exists('isAuth')) {
    function isAuth() : void {
        if(!isset($_SESSION['login'])) {
            header('Location: /');
        }
    }
}
// FIN DE CORRECCIÓN para isAuth()


// INICIO DE CORRECCIÓN: Protección para isAdmin()
if (!function_exists('isAdmin')) {
    function isAdmin() : void {
        if(!isset($_SESSION['admin']) || !$_SESSION['admin']) {
            header('Location: /');
        }
    }
}
// FIN DE CORRECCIÓN para isAdmin()

// INICIO DE CORRECCIÓN: Protección para esUltimo()
if (!function_exists('esUltimo')) {
    function esUltimo(string $actual, string $proximo) : bool {
        if ($actual !== $proximo) {
            return true;
        }
        return false;
    }
}
// FIN DE CORRECCIÓN para esUltimo()

// INICIO DE CORRECCIÓN: Protección para calcularTotal()
if (!function_exists('calcularTotal')) {
    function calcularTotal(array $citas, string $idCita) : int {
        $total = 0;
        foreach($citas as $cita) {
            if($cita->id === $idCita) {
                $total += (int)$cita->precio;
            }
        }
        return $total;
    }
}
// FIN DE CORRECCIÓN para calcularTotal()