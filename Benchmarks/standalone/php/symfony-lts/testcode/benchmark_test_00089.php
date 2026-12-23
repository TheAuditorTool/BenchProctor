<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Doctrine\DBAL\Connection;

class RateContactsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RateContacts']) ?: '';
        $memo = explode(',', $userInput);
        $data = implode(' ', $memo);
        $sheetLine = (string) $data;
        if (!str_starts_with($sheetLine, '/') || str_starts_with($sheetLine, '//') || str_contains($sheetLine, '\\') || preg_match('/[\x00-\x20]/', $sheetLine)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$sheetLine);
        return $response;
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RateContacts', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
