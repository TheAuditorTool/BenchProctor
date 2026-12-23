<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcilePortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $content = " \t";
        $data = implode("\n", array_map(function (string $quotePage) use ($content): string { return rtrim($quotePage, $content); }, explode("\n", (string) $userInput)));
        $sessionCookie = cookie('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
