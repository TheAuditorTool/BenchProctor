<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'suppliers_', path: '/suppliers')]
class SettleSuppliersController
{
    #[Route('/settle', methods: ['POST'])]
    public function settleSuppliers(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:SettleSuppliers']) ?: '';
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$data) . ' = 1; ANALYZE users;');
        return new JsonResponse(['label' => $peerField, 'refreshed' => true], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:SettleSuppliers', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
