<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query('locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        $response = response()->json(['ok' => 1]);
        $response->header('Set-Cookie', 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict');
        return $response;
    }
}
