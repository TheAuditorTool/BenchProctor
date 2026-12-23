<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'installments_', path: '/installments')]
class ActivateInstallmentsController
{
    #[Route('/activate', methods: ['POST'])]
    public function activateInstallments(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ActivateInstallments']) ?: '';
        $chunk = explode(',', (string) $userInput);
        $sheetRecord = [];
        while (count($chunk)) { $sheetRecord[] = trim(array_shift($chunk)); }
        $data = implode(',', $sheetRecord);
        $entry = max(0, min((int)$data, 1048576));
        $quantity = (int) $entry;
        $lineTotal = intval($quantity * 1999);
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ActivateInstallments', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
