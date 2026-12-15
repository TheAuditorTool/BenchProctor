<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockTasksController
{
    public function lockTasks(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict']);
    }
}
