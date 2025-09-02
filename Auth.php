<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Models\TeacherModel;

class Auth extends BaseController
{
    // Single POST that inserts into auth_user and teachers (1-1) then returns JWT
    public function register()
    {
        $data = $this->request->getJSON(true) ?? $this->request->getPost();

        $required = ['email','password','first_name','last_name','university_name','gender','year_joined'];
        foreach ($required as $field) {
            if (!isset($data[$field]) || $data[$field]==='') {
                return $this->failValidationErrors("$field is required");
            }
        }

        $userModel = new UserModel();
        $teacherModel = new TeacherModel();

        if ($userModel->where('email', $data['email'])->first()) {
            return $this->failResourceExists('Email already registered');
        }

        $userId = $userModel->insert([
            'email' => $data['email'],
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'],
            'password' => password_hash($data['password'], PASSWORD_BCRYPT),
        ], true);

        if (!$userId) {
            return $this->fail('Failed to create user');
        }

        $teacherId = $teacherModel->insert([
            'user_id' => $userId,
            'university_name' => $data['university_name'],
            'gender' => $data['gender'],
            'year_joined' => (int)$data['year_joined'],
        ], true);

        if (!$teacherId) {
            return $this->fail('Failed to create teacher');
        }

        $token = $this->makeToken(['sub' => $userId, 'email' => $data['email']]);

        return $this->respondCreated([
            'message' => 'Registered successfully',
            'token' => $token,
            'user_id' => $userId,
            'teacher_id' => $teacherId
        ]);
    }

    public function login()
    {
        $data = $this->request->getJSON(true) ?? $this->request->getPost();
        $required = ['email','password'];
        foreach ($required as $field) {
            if (!isset($data[$field]) || $data[$field]==='') {
                return $this->failValidationErrors("$field is required");
            }
        }

        $userModel = new UserModel();
        $user = $userModel->where('email', $data['email'])->first();
        if (!$user || !password_verify($data['password'], $user['password'])) {
            return $this->failUnauthorized('Invalid credentials');
        }

        $token = $this->makeToken(['sub' => $user['id'], 'email' => $user['email']]);

        return $this->respond([
            'message' => 'Login successful',
            'token' => $token
        ]);
    }
}
