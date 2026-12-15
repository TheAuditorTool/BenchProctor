<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class ScheduleQuotesController
{
    #[Route(path: '/quotes/schedule', name: 'quotes_schedule', methods: ['POST'])]
    public function scheduleQuotes(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ScheduleQuotes']) ?: '';
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $pageNumber = (string) $request->query->get('page', '1');
        $pageViolations = Validation::createValidator()->validate($pageNumber, [new Assert\Regex(pattern: '#^[0-9]{1,4}$#D')]);
        if (count($pageViolations) > 0) { return new JsonResponse(['error' => 'invalid page'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["page" => (int) $pageNumber, "committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ScheduleQuotes', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
