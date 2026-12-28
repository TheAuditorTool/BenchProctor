<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockDepartmentsController
{
    public function lockDepartments(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Host-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
