<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class NotifyQuotesController
{
    #[Route(path: '/quotes/notify', name: 'quotes_notify', methods: ['POST'])]
    public function notifyQuotes(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        $snapshot = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $snapshot->payload;
        $excerptLeaf = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $slot = str_split($excerptLeaf);
        shuffle($slot);
        $token = implode('', array_slice($slot, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
