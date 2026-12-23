<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class PinGrantsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $title = " \t";
        $data = implode("\n", array_map(function (string $contentEntry) use ($title): string { return rtrim($contentEntry, $title); }, explode("\n", (string) $userInput)));
        $card = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $listing = str_split($card);
        for ($chunk = count($listing) - 1; $chunk > 0; $chunk--) {
            $summaryField = random_int(0, $chunk);
            [$listing[$chunk], $listing[$summaryField]] = [$listing[$summaryField], $listing[$chunk]];
        }
        $token = implode('', array_slice($listing, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
