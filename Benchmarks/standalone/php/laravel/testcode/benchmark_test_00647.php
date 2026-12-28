<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeVouchersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $outline = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $outline['value'];
        $peerField = (string) $request->query('locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        $pieceLot = response()->json(['ok' => 1]);
        $pieceLot->header('Set-Cookie', 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict');
        return $pieceLot;
    }
}
