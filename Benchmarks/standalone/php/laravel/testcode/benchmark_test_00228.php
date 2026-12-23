<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SplitPayoutsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $slot = function ($sheetItem): string { return trim((string) $sheetItem); };
        $data = $slot($userInput);
        $peerField = (string) $request->header('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('PARTNER_TOKEN_KEY');
            if ($peerSecret === '') { return response()->json(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid partner token'], 401); }
            if (($peerToken['iss'] ?? '') !== 'https://issuer.internal' || ($peerToken['aud'] ?? '') !== 'partner') { return response()->json(['error' => 'invalid partner token'], 401); }
            session(['last_partner' => $peerToken['sub'] ?? '']);
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $detail = basename((string) ((json_decode($payload, true) ?: [])['kid'] ?? ''));
        $note = '/etc/app/keys/' . $detail . '.pub';
        if ($detail === '' || !is_file($note)) { return abort(403, 'invalid signature'); }
        $partnerKey = openssl_pkey_get_public((string) file_get_contents($note));
        if (openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return abort(403, 'invalid signature'); }
        $order = json_decode($payload, true) ?: [];
        return response()->json(['order' => $order['id'] ?? null], 200);
    }
}
