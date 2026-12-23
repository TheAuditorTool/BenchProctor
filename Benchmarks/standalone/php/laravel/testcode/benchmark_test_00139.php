<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelCouponsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $block);
        $data = $block[1];
        $peerField = (string) $request->header('X-Device-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('DEVICE_TOKEN_KEY');
            if ($peerSecret === '') { return response()->json(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid device token'], 401); }
            if (($peerToken['iss'] ?? '') !== 'https://issuer.internal' || ($peerToken['aud'] ?? '') !== 'device') { return response()->json(['error' => 'invalid device token'], 401); }
            session(['last_device' => $peerToken['sub'] ?? '']);
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $fieldCard = (string) getenv('INVITE_SIGNING_KEY');
        if ($fieldCard === '') { return abort(503, 'invite verification unavailable'); }
        $detail = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $fieldCard, true)), '+/', '-_'), '=');
        if (!hash_equals($detail, $signaturePart)) { return abort(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        if (($invite['iss'] ?? '') !== 'https://issuer.internal' || ($invite['aud'] ?? '') !== 'orders-api') { return abort(403, 'invalid invite'); }
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
