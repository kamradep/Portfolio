<!DOCTYPE html>
<html lang="fr">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $page_title ?></title>

  <meta name="description" content="Portfolio de TIBULEAC DENIS, développeur web et passionné par la création numérique. Découvrez mes projets, compétences et expériences dans le domaine du développement web, ainsi que ma passion pour la photographie et le design.">
  <meta name="author" content="TIBULEAC DENIS">
  <meta name="keywords" content="développeur, designer, créateur, photographie, design, web, portfolio, projets, compétences, expérience, numérique">

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap" rel="stylesheet" />

  <link rel="icon" href="assets/logo.png" type="image/x-icon">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
  <link rel="stylesheet" href="public/css/common/header.css">
  <link rel="stylesheet" href="public/css/common/footer.css">
  <link rel="stylesheet" href="public/css/<?= $css ?>">

  <script src="public/js/common/header.js" defer></script>
  <script src="public/js/common/footer.js" defer></script>
  <script src="public/js/<?= $js ?>" defer></script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400..900&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400..900&family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=UnifrakturMaguntia&family=Rajdhani:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
</head>

<body>
  <!-- TOP NAV BAR -->
  <header>
    <nav id="topbar">


      <div class="tabs">
        <button class="tab" onclick="scrollToSection('sidemenu')">HOME</button>
        <button class="tab" onclick="scrollToSection('about')">À PROPOS</button>
        <button class="tab" onclick="scrollToSection('projects')">PROJETS</button>
        <button class="tab" onclick="scrollToSection('skills')">COMPÉTENCES</button>
        <button class="tab" onclick="scrollToSection('contact')">CONTACT</button>
        <i id="login-link" class="tab"><a href="index.php?route=login">LOGIN</a></i>

      </div>

    </nav>

    <button class="hamburger" aria-label="Ouvrir le menu" aria-expanded="false">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <div class="mobile-menu">
      <button class="tab active" onclick="scrollTo(0,0)">HOME</button>
      <button class="tab" onclick="scrollToSection('about')">À PROPOS</button>
      <button class="tab" onclick="scrollToSection('projects')">PROJETS</button>
      <button class="tab" onclick="scrollToSection('skills')">COMPÉTENCES</button>
      <button class="tab" onclick="scrollToSection('contact')">CONTACT</button>
    </div>

    <!-- Overlay for mobile menu -->
    <div class="overlay" aria-hidden="true"></div>
  </header>