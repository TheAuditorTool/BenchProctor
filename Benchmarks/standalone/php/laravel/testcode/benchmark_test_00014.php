<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmCouponsController
{
    public function confirmCoupons(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $section = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $section['value'];
        $peerField = (string) $request->header('X-Client-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('CLIENT_TOKEN_KEY');
            if ($peerSecret === '') { return response()->json(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid client token'], 401); }
            session(['last_client' => $peerToken['sub'] ?? '']);
        }
        $jwt = (string)$data;
        $titleColumn = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $panel) { $titleColumn[basename($panel, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($panel), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $titleColumn);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
