<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class RankListingsController
{
    #[Route(path: '/listings/rank', name: 'listings_rank', methods: ['POST'])]
    public function rankListings(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RankListings']) ?: '';
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $inviteKeys = array_filter([(string) getenv('INVITE_SIGNING_KEY'), (string) getenv('INVITE_SIGNING_KEY_PREVIOUS')]);
        if ($inviteKeys === []) { return throw new HttpException(503, 'invite verification unavailable'); }
        $signed = false;
        foreach ($inviteKeys as $inviteKey) { $signed = $signed || hash_equals(rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $inviteKey, true)), '+/', '-_'), '='), $signaturePart); }
        if (!$signed) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RankListings', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
