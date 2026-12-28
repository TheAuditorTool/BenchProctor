<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendPackagesController
{
    public function suspendPackages(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $chunk) { $data = $userInput; }
        $peerField = (string) $request->header('X-Layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        $response = response()->json(['ok' => 1]);
        $response->header('Set-Cookie', '__Host-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $response;
    }
}
