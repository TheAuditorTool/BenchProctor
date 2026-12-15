<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class TransferClaimsController
{
    #[Route(path: '/claims/transfer', name: 'claims_transfer', methods: ['POST'])]
    public function transferClaims(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:TransferClaims']) ?: '';
        $data = str_replace("\0", '', $userInput);
        $caption = (string) $request->query->get('caption', '');
        if ($caption !== '') { return new Response(\Parsedown::instance()->setSafeMode(true)->text($caption), 200, ['Content-Type' => 'text/html']); }
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:TransferClaims', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
