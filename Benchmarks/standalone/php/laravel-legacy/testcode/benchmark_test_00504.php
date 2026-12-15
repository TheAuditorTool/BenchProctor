<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $response = response()->json(['ok' => 1]);
        $response->header('Set-Cookie', '__Secure-session=' . rawurlencode((string)$userInput) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $response;
    }
}
