<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/articles/pin', methods: ['POST'])]
class PinArticlesController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = ($userInput !== null) ? $userInput : '';
        $token = sodium_bin2base64((new \Random\Randomizer(new \Random\Engine\Secure()))->getBytes(24), SODIUM_BASE64_VARIANT_URLSAFE_NO_PADDING);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
