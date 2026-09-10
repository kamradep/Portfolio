<?php

require_once 'app/controller/controller.php';

function generateDashboardPage() {
    $data = [
        'reservations' => [],
        'css' => 'dashboard.css',
        'js' => 'dashboard.js',
        'page_title' => 'Dashboard',
        'view' => 'app/view/admin_dashboard.view.php',
        'layout' => 'app/view/common/layout.php',
    ];

    generatePage($data);
}
