<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowRostersController
{
    public function showRosters(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $card = [];
        $card[] = (string) $userInput;
        $data = implode('', $card);
        $peerField = (string) $request->header('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/partner/*.key') ?: [] as $peerFile) { $peerKeys[basename($peerFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($peerFile)), 'HS256'); }
            if ($peerKeys === []) { return response()->json(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid partner token'], 401); }
            session(['last_partner' => $peerToken['sub'] ?? '']);
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $partnerKey = openssl_pkey_get_public((string) file_get_contents('/etc/app/keys/partner.pub'));
        if (openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return abort(403, 'invalid signature'); }
        $order = json_decode($payload, true) ?: [];
        if (($order['iss'] ?? '') !== 'https://issuer.internal' || ($order['aud'] ?? '') !== 'orders-api') { return abort(403, 'invalid signature'); }
        return response()->json(['order' => $order['id'] ?? null], 200);
    }
}
