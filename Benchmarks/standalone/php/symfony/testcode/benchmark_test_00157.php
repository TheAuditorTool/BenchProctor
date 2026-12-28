<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'assets_', path: '/assets')]
class ScheduleAssetsController
{
    #[Route('/schedule/{id<.+>}', methods: ['POST'])]
    public function scheduleAssets(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $field = function ($postingField): string { return trim((string) $postingField); };
        $data = $field($userInput);
        $segment = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $panel = str_split($segment);
        $token = '';
        for ($slotCard = 0; $slotCard < 32; $slotCard++) { $token .= $segment[array_rand($panel)]; }
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
