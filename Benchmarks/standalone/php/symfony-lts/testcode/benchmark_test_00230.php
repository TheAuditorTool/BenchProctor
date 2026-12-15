<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class SplitRewardsController
{
    public function splitRewards(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:SplitRewards']) ?: '';
        $data = str_replace("\0", '', $userInput);
        $payloadKey = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($payloadKey === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $signedPayload = (string) $data;
        $payloadDot = strrpos($signedPayload, '.');
        $verifiedPayload = $payloadDot ? substr($signedPayload, 0, $payloadDot) : '';
        $expectedTag = rtrim(strtr(base64_encode(hash_hmac('sha256', $verifiedPayload, $payloadKey, true)), '+/', '-_'), '=');
        if ($verifiedPayload === '' || !hash_equals($expectedTag, rtrim(substr($signedPayload, $payloadDot + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($verifiedPayload);
        return new JsonResponse(["committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:SplitRewards', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
