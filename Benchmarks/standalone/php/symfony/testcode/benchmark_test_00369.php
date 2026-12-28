<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'estimates_', path: '/estimates')]
class DetailEstimatesController
{
    #[Route('/detail', methods: ['POST'])]
    public function detailEstimates(Request $request, Connection $conn)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $segment = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($segment) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $sentenceUnit = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $content = str_split($sentenceUnit);
        shuffle($content);
        $token = implode('', array_slice($content, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
