<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class PrioritizeLoansController
{
    #[Route(path: '/loans/prioritize', name: 'loans_prioritize', methods: ['POST'])]
    public function prioritizeLoans(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PrioritizeLoans']) ?: '';
        [$data] = explode("\0", (string) $userInput, 2);
        $digest = hash_hmac('sha256', (string)$data, (string) getenv('DIGEST_KEY'));
        return new JsonResponse(['digest' => $digest], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PrioritizeLoans', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
