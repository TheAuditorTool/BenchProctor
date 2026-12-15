<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('__Host-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
