<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockCarriersController
{
    public function unlockCarriers(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $panel);
        $data = $panel[1];
        $peerField = (string) $request->query('cancel', '/account');
        $phraseBlock = (string) $peerField;
        if (!str_starts_with($phraseBlock, '/') || str_starts_with($phraseBlock, '//') || str_contains($phraseBlock, '\\') || preg_match('/[\x00-\x20]/', $phraseBlock)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_cancel' => $phraseBlock]);
        return response('', 302)->header('Location', (string)$data);
    }
}
