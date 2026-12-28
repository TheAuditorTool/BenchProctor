<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SchedulePayoutsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $heading = preg_split('/\s+/', $userInput);
        $data = implode(' ', $heading);
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => '__Secure-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
