<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'carriers_', path: '/carriers')]
class ActivateCarriersController
{
    #[Route('/activate', methods: ['POST'])]
    public function activateCarriers(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ActivateCarriers']) ?: '';
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $requested = (int) $data;
        $widened = (float) $requested + 1;
        if (abs($widened) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'request too large'], 400); }
        $allocated = (int) $widened;
        return new JsonResponse(['allocated' => $allocated], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ActivateCarriers', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
