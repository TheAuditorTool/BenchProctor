<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitLeadsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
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
