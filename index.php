<?php
// Minimal bootstrap for CodeIgniter 4 app with Composer.
define('FCPATH', __DIR__ . DIRECTORY_SEPARATOR);
require FCPATH . '../vendor/autoload.php';
$app = Config\Services::codeigniter();
$app->initialize();
$app->run();
