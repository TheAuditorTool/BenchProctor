<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeClinicsController
{
    public function prioritizeClinics(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => '__Host-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
