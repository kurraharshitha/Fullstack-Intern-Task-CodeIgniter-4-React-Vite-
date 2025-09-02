<?php

namespace App\Controllers;

use App\Models\TeacherModel;

class Teachers extends BaseController
{
    public function index()
    {
        $user = $this->requireAuth();
        if ($user instanceof \CodeIgniter\HTTP\ResponseInterface) {
            return $user;
        }

        $model = new TeacherModel();
        $rows = $model->select('teachers.id, auth_user.email, auth_user.first_name, auth_user.last_name, teachers.university_name, teachers.gender, teachers.year_joined')
                      ->join('auth_user', 'auth_user.id = teachers.user_id')
                      ->findAll();

        return $this->respond(['data' => $rows]);
    }
}
