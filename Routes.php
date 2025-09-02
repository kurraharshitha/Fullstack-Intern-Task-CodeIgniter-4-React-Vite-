<?php

$routes->setDefaultNamespace('App\Controllers');
$routes->setDefaultController('Home');
$routes->setDefaultMethod('index');
$routes->setTranslateURIDashes(false);
$routes->set404Override();
$routes->setAutoRoute(false);

$routes->post('api/register', 'Auth::register');
$routes->post('api/login', 'Auth::login');
$routes->get('api/teachers', 'Teachers::index');
