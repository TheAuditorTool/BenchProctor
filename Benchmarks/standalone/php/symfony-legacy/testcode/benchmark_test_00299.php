<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'proposals_', path: '/proposals')]
class RateProposalsController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateProposals(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RateProposals']) ?: '';
        $data = sprintf('%s', $userInput);
        $field = $request->files->get((string)$data);
        $elementLot = $field->getClientOriginalName();
        return new JsonResponse(['name' => $elementLot], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RateProposals', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
