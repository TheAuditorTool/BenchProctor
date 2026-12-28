<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ReviewInvoicesController
{
    #[Route(path: '/invoices/review', name: 'invoices_review', methods: ['POST'])]
    public function reviewInvoices(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewInvoices']) ?: '';
        ['value' => $data] = ['value' => $userInput];
        $sample = copy('/var/app/data/' . (string)$data, '/var/app/archive/' . basename((string)$data));
        return new JsonResponse(['archived' => $sample], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewInvoices', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
