<?php

require_once 'app/controller/controller.php';
require_once 'app/model/carte.model.php';
require_once 'app/model/model.php';

/**
 * controller en charge de la génération de la page d'accueil
 *
 * @return void
 */

function generateRealisationsPage(){
    $data = [
        'css' => 'Realisations.css',
        'js' => 'realisations.js',

        'page_title' => "Realisations Tibuleac Denis",
        'view' => 'app/view/realisations.view.php',
        'layout' => 'app/view/common/layout.php',
    ];
    
    generatePage($data);
}