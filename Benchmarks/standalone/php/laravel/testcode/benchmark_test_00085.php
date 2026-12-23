<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeRatingsController
{
    public function finalizeRatings(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->query('locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Host-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        $detail = response()->json(['ok' => 1]);
        $detail->header('Set-Cookie', '__Host-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $detail;
    }
}
