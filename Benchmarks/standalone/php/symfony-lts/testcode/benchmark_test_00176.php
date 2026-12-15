<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendLotsController
{
    public function suspendLots(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $payloadKey = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($payloadKey === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $signedPayload = (string) $data;
        $payloadDot = strrpos($signedPayload, '.');
        $verifiedPayload = $payloadDot ? substr($signedPayload, 0, $payloadDot) : '';
        $expectedTag = rtrim(strtr(base64_encode(hash_hmac('sha256', $verifiedPayload, $payloadKey, true)), '+/', '-_'), '=');
        if ($verifiedPayload === '' || !hash_equals($expectedTag, rtrim(substr($signedPayload, $payloadDot + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($verifiedPayload, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
