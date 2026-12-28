<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileCartsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $section = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $section['value'];
        $peerField = (string) $request->query('locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        $noteStrip = response()->json(['ok' => 1]);
        $noteStrip->header('Set-Cookie', '__Secure-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $noteStrip;
    }
}
