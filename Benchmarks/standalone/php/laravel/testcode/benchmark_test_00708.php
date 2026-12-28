<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SettleTripsController
{
    public function settleTrips(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $section = explode(',', $userInput);
        $data = implode(' ', $section);
        $peerField = (string) $request->header('X-Device-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('DEVICE_TOKEN_KEY');
            if ($peerSecret === '') { return response()->json(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid device token'], 401); }
            session(['last_device' => $peerToken['sub'] ?? '']);
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $snapshotRow = basename((string) ((json_decode($payload, true) ?: [])['kid'] ?? ''));
        $item = '/etc/app/keys/' . $snapshotRow . '.pub';
        if ($snapshotRow === '' || !is_file($item)) { return abort(403, 'invalid signature'); }
        $partnerKey = openssl_pkey_get_public((string) file_get_contents($item));
        if (openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return abort(403, 'invalid signature'); }
        $order = json_decode($payload, true) ?: [];
        return response()->json(['order' => $order['id'] ?? null], 200);
    }
}
