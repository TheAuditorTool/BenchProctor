<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeVouchersController
{
    public function summarizeVouchers(Request $request)
    {
        $userInput = $request->header('Host', '');
        $caption = [];
        $caption[] = (string) $userInput;
        $data = implode('', $caption);
        $peerField = (string) $request->header('X-Device-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('DEVICE_TOKEN_KEY');
            if ($peerSecret === '') { return response()->json(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid device token'], 401); }
            session(['last_device' => $peerToken['sub'] ?? '']);
        }
        $jwt = (string)$data;
        $fieldEntry = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $fragment) { $fieldEntry[basename($fragment, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($fragment), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $fieldEntry);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
