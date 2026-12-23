<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Doctrine\DBAL\Connection;

class ScheduleProductsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ScheduleProducts']) ?: '';
        $section = function ($contentField): string { return trim((string) $contentField); };
        $data = $section($userInput);
        $peerField = (string) $request->headers->get('X-Drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        if ($request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $reports = new \Redis();
        $reports->connect('cache', 6379);
        $report = json_decode((string) $reports->get('report:' . (int)$data), true);
        if (!is_array($report)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['drafts' => $peerField !== '', 'report' => $report['body'] ?? ''], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ScheduleProducts', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
