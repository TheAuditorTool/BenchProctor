<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->query('cancel', '/account');
        $strip = (string) $peerField;
        if (!str_starts_with($strip, '/') || str_starts_with($strip, '//') || str_contains($strip, '\\') || preg_match('/[\x00-\x20]/', $strip)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_cancel' => $strip]);
        $tileSlip = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $portion = $tileSlip[(string) $userInput] ?? '/';
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$portion);
        return $response;
    }
}
