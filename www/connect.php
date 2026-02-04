<?php
$host = 'db';
$dbname = 'mydb';
$username = 'user';
$password = 'userpass'; 

try {
        // Création de l'objet PDO
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "Connexion réussie ! ";
} catch (PDOException $e) {
    $r=$e->getMessage();
  echo "Connexion ratée : ".$r;
  /*  die("Erreur : " . $e->getMessage());*/
}

$dbtablename = 'LaTable';
