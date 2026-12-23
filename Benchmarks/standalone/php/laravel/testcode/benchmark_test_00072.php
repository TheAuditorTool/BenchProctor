<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LockEnrollmentsController
{
    public function lockEnrollments(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $peerField = (string) $request->query('layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        $panel = response()->json(['ok' => 1]);
        $panel->header('Set-Cookie', 'session=' . rawurlencode((string)$userInput) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $panel;
    }
}
