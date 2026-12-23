<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowDriversController
{
    public function showDrivers(Request $request)
    {
        $userInput = $request->getContent();
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Host-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        return response()->json(['ok' => 1])->cookie('__Secure-session', (string)$data, 0, '/', null, true, true, false, 'Strict');
    }
}
