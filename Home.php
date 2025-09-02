<?php

namespace App\Controllers;

class Home extends BaseController
{
    public function index()
    {
        return $this->response->setJSON(['status' => 'ok', 'app' => 'CI4 backend up']);
    }
}
