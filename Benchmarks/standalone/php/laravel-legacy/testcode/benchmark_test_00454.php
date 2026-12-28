<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyUnitsController
{
    public function notifyUnits(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $passage = preg_split('/\s+/', $userInput);
        $data = implode(' ', $passage);
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict']);
    }
}
