<?php
$loginError = $error ?? '';
?>

<main class="login-page">
  <section class="login-shell">
    <div class="login-visual">
      <div class="brand-block">
        <span class="brand-kicker">Administration</span>
        <h1>Tibuleac</h1>
      </div>
      <p>Bienvenue dans l’espace de gestion de votre portfolio. Merci de pas ma pirater je suis gentil</p>
    </div>

    <form class="login-form" method="post" action="index.php?route=login">
      <div class="login-header">
        <h2>Connexion</h2>
        <p>Identifiez-vous pour accéder au tableau de bord.</p>
      </div>

      <?php if (!empty($loginError)) : ?>
        <div class="login-error"><?= htmlspecialchars($loginError, ENT_QUOTES, 'UTF-8'); ?></div>
      <?php endif; ?>

      <label class="field">
        <span>Nom d'utilisateur</span>
        <input type="text" name="username" autocomplete="username" required>
      </label>

      <label class="field">
        <span>Mot de passe</span>
        <input type="password" name="password" autocomplete="current-password" required>
      </label>

      <button class="login-button" type="submit">Se connecter</button>
    </form>
  </section>
</main>
