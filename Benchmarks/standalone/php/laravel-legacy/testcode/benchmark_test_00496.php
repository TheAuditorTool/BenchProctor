<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleMenusController
{
    public function scheduleMenus(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $part = " \t";
        $data = implode("\n", array_map(function (string $sheetStrip) use ($part): string { return rtrim($sheetStrip, $part); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
