<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/accounts/lock', methods: ['POST'])]
class LockAccountsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:LockAccounts']) ?: '';
        $data = str_replace("\0", '', $userInput);
        [, $claimsPart] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($claimsPart), true) ?: [];
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:LockAccounts', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
