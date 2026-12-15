<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class FinalizeAgreementsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:FinalizeAgreements']) ?: '';
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $lookup = function () use ($data) {
            passthru('whois -- ' . (string)$data);
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($lookup, 200, ['Content-Type' => 'text/plain']);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:FinalizeAgreements', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
