<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/contracts/publish', methods: ['POST'])]
class PublishContractsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PublishContracts']) ?: '';
        $data = substr((string) $userInput, 0, 1048576);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $outline = array_filter([(string) getenv('INVITE_SIGNING_KEY'), (string) getenv('INVITE_SIGNING_KEY_PREVIOUS')]);
        if ($outline === []) { return throw new HttpException(503, 'invite verification unavailable'); }
        $draftPage = false;
        foreach ($outline as $notice) { $draftPage = $draftPage || hash_equals(rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $notice, true)), '+/', '-_'), '='), $signaturePart); }
        if (!$draftPage) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PublishContracts', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
