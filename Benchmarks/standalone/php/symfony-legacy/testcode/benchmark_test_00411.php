<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Doctrine\DBAL\Connection;

class ReviewInvoicesController
{
    public function reviewInvoices(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewInvoices']) ?: '';
        [$data] = explode("\0", (string) $userInput, 2);
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($page, 200, ['Content-Type' => 'text/html']);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewInvoices', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
