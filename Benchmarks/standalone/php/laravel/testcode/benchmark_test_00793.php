<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateShiftsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $section = " \t";
        $data = implode("\n", array_map(function (string $entryItem) use ($section): string { return rtrim($entryItem, $section); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        $sessionCookie = cookie('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
