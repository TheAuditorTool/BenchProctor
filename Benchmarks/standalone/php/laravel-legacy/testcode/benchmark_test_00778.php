<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenDepositsController
{
    public function reopenDeposits(Request $request)
    {
        $userInput = $request->getContent();
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $payloadKey = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($payloadKey === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $signedPayload = (string) $data;
        $payloadDot = strrpos($signedPayload, '.');
        $verifiedPayload = $payloadDot ? substr($signedPayload, 0, $payloadDot) : '';
        $expectedTag = rtrim(strtr(base64_encode(hash_hmac('sha256', $verifiedPayload, $payloadKey, true)), '+/', '-_'), '=');
        if ($verifiedPayload === '' || !hash_equals($expectedTag, rtrim(substr($signedPayload, $payloadDot + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$verifiedPayload);
        return response()->json(['document' => $document], 200);
    }
}
