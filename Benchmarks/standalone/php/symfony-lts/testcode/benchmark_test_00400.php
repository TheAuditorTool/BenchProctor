<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ReconcileWarrantiesController
{
    public function reconcileWarranties(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReconcileWarranties']) ?: '';
        $data = sprintf('%s', $userInput);
        $entry = (string) getenv('PAYLOAD_MAC_KEY');
        [$pageStack, $card] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($entry === '' || !hash_equals(hash_hmac('sha256', $card, $entry), $pageStack)) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($card);
        return new JsonResponse(["committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReconcileWarranties', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
