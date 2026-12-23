<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'lessons_', path: '/lessons')]
class EstimateLessonsController
{
    #[Route('/estimate', methods: ['POST'])]
    public function estimateLessons(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:EstimateLessons']) ?: '';
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Verbose', 'no');
        $detail = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $request->getSession()->set('last_verbose', $detail);
        $draftStrip = new \Redis();
        $draftStrip->connect('cache', 6379);
        $draftStrip->set('tenant:display_name', (string) $data);
        return new JsonResponse(["committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:EstimateLessons', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
