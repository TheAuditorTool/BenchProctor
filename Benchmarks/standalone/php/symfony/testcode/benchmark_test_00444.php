<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/appointments/archive', methods: ['POST'])]
class ArchiveAppointmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $panel = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $panel->payload;
        $panelBlock = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $part = str_split($panelBlock);
        shuffle($part);
        $token = implode('', array_slice($part, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
