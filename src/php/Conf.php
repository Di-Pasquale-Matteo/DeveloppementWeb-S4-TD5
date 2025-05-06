<?php

class Conf {
    private static $database = array(
        // IP de PostgreSQL à l'IUT
        'hostname' => '162.38.222.151',
        'database' => 'iut',
        'login'    => 'dipasqualem', // votre login IUT
        // votre mdp PostgreSQL = mot de passe LDAP
        //                      = mot de passe sur les machines
        'password' => 'Bricole_48',
    );

    static public function getLogin() {
        return self::$database['login'];
    }

    static public function getHostname() {
        return self::$database['hostname'];
    }

    static public function getDatabase() {
        return self::$database['database'];
    }

    static public function getPassword() {
        return self::$database['password'];
    }

}

?>
