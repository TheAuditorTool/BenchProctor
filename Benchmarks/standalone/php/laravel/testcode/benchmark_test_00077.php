<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelCouponsController
{
    public function cancelCoupons(Request $request)
    {
        $userInput = $request->header('Host', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $payloadKey = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($payloadKey === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $signedPayload = (string) $data;
        $payloadDot = strrpos($signedPayload, '.');
        $verifiedPayload = $payloadDot ? substr($signedPayload, 0, $payloadDot) : '';
        $expectedTag = rtrim(strtr(base64_encode(hash_hmac('sha256', $verifiedPayload, $payloadKey, true)), '+/', '-_'), '=');
        if ($verifiedPayload === '' || !hash_equals($expectedTag, rtrim(substr($signedPayload, $payloadDot + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($verifiedPayload);
        return response()->json(['ok' => 1]);
    }
}
