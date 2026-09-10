<?php
function verifyUserCredentials(string $username, string $password): bool {
    try {
        $dsn = 'mysql:dbname=my_database;host=' . DB_HOST . ';charset=' . DB_CHARSET;
        $pdo = new PDO($dsn, DB_USER, DB_PASSWORD);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

        $stmt = $pdo->prepare("SELECT mdp FROM Administrateur WHERE nom = ?");
        $stmt->execute([$username]);
        $user = $stmt->fetch();

        if ($user === false) {
            return false;
        }

        return password_verify($password, $user['mdp']);
    } catch (PDOException $e) {
        return false;
    }
}
