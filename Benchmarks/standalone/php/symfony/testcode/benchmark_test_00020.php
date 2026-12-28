<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'facilities_', path: '/facilities')]
class HoldFacilitiesController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdFacilities(Request $request, Connection $conn)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $content = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($content) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $partPanel = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $quote = str_split($partPanel);
        for ($part = count($quote) - 1; $part > 0; $part--) {
            $segment = random_int(0, $part);
            [$quote[$part], $quote[$segment]] = [$quote[$segment], $quote[$part]];
        }
        $token = implode('', array_slice($quote, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
