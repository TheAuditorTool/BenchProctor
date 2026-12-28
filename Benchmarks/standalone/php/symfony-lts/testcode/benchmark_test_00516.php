<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/patients/confirm', methods: ['POST'])]
class ConfirmPatientsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ConfirmPatients']) ?: '';
        $data = (!empty($userInput)) ? $userInput : '';
        $snapshot = [];
        $lookup = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $snapshot);
        $stripGroup = (string) stream_get_contents($snapshot[1]);
        proc_close($lookup);
        return new JsonResponse(['record' => $stripGroup], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ConfirmPatients', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
