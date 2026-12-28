<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockBookingsController
{
    public function lockBookings(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $section = " \t";
        $data = implode("\n", array_map(function (string $slotPage) use ($section): string { return rtrim($slotPage, $section); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        $sessionCookie = cookie('session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
