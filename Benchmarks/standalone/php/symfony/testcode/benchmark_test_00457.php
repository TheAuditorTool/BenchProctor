<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'agreements_', path: '/agreements')]
class SummarizeAgreementsController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizeAgreements(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:SummarizeAgreements']) ?: '';
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $destinations = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $processed = $destinations[(string) $data] ?? '/';
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$processed);
        return $response;
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:SummarizeAgreements', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
