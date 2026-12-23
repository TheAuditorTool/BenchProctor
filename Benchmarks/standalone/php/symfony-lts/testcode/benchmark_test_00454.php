<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class PrioritizeSurveysController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PrioritizeSurveys']) ?: '';
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $quote): string => strtoupper($quote[0]), (string) $userInput);
        $paragraphExtent = (int) $data;
        $summary = (int) ($paragraphExtent + 1);
        return new JsonResponse(['allocated' => $summary], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PrioritizeSurveys', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
