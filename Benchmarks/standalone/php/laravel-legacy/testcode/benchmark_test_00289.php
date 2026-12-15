<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('__Secure-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
