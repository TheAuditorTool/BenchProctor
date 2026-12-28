<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeEventsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $chunk = " \t";
        $data = implode("\n", array_map(function (string $sectionUnit) use ($chunk): string { return rtrim($sectionUnit, $chunk); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
