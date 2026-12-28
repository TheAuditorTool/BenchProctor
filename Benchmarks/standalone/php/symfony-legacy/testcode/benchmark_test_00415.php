<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'venues_', path: '/venues')]
class PublishVenuesController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishVenues(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = base64_decode($userInput);
        $snapshot = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $cellPart = str_split($snapshot);
        for ($chunk = count($cellPart) - 1; $chunk > 0; $chunk--) {
            $subjectBlock = random_int(0, $chunk);
            [$cellPart[$chunk], $cellPart[$subjectBlock]] = [$cellPart[$subjectBlock], $cellPart[$chunk]];
        }
        $token = implode('', array_slice($cellPart, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
