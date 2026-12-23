<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'warehouses_', path: '/warehouses')]
class PublishWarehousesController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishWarehouses(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PublishWarehouses']) ?: '';
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        if (!preg_match('#^[[:print:]]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $portion = $request->getSession()->getFlashBag();
        $portion->add('verified_notice', (string) $data);
        return new JsonResponse(["committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PublishWarehouses', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
