<?php
session_start();

require_once 'config.php';
require_once 'app/model/model.php';
require_once 'app/controller/controller.php';



$route='home';
if (!empty($_GET['route'])) {
    $route=$_GET['route'];
}

$protectedRoutes = ['dashboard'];

if (in_array($route, $protectedRoutes) && empty($_SESSION['logged_in'])) {
    header('Location: index.php?route=login');
    exit;
}

switch ($route) {
    case 'home':
        
        require_once ('app/controller/home.controller.php');
        generateHomePage();
        
    break;
    case 'realisations':
        
        require_once ('app/controller/realisations.controller.php');
        generateRealisationsPage();
        
    break;

    case 'dashboard':
        
        require_once ('app/controller/dashboard.controller.php');
        generateDashboardPage();
        
    break;
    
    case 'login':
        
        require_once ('app/controller/login.controller.php');
        generateLoginPage();
        
    break;

    case 'logout':

        require_once ('app/controller/logout.controller.php');
        processLogout();

    break;

    case 'submitReservation':
        
        require_once ('app/controller/submitReservation.controller.php');
        SubmitReservation();
        
    break;


    case 'mentions-legales':
        require_once ('app/controller/mentionsLegales.controller.php');
        generateMentionsPage();
    break;
    
    case 'confidentialite':
        require_once ('app/controller/confidentialite.controller.php');
        generateConfidentialitePage();
    break;
    
    /* 
    case 'error':
        require_once ('app/controller/error.controller.php');
        generateErrorPage();
    */
    default:
    exit;
        /*die("Erreur : Page inconnue !")*/;
}


