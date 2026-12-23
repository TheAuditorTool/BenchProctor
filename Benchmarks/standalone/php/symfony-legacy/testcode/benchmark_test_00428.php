<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class ConfirmRatingsController
{
    #[Route(path: '/ratings/confirm', name: 'ratings_confirm', methods: ['POST'])]
    public function confirmRatings(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ConfirmRatings']) ?: '';
        $subject = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $subject->value();
        $peerField = (string) $request->query->get('verbose', 'no');
        $panelPart = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $request->getSession()->set('last_verbose', $panelPart);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ConfirmRatings', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
