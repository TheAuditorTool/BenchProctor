<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeOrdersController
{
    public function prioritizeOrders(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $peerField = (string) $request->query('layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        $caption = response()->json(['ok' => 1]);
        $caption->header('Set-Cookie', 'session=' . rawurlencode((string)$userInput) . '; Path=/; HttpOnly; SameSite=Strict');
        return $caption;
    }
}
