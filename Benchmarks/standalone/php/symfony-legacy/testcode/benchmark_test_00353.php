<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class NotifyDeliveriesController
{
    #[Route(path: '/deliveries/notify', name: 'deliveries_notify', methods: ['POST'])]
    public function notifyDeliveries(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        $portion = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($portion) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $titleSheet = openssl_random_pseudo_bytes(16);
        $token = bin2hex($titleSheet);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
