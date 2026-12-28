<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class MergeDonationsController
{
    #[Route(path: '/donations/merge', name: 'donations_merge', methods: ['POST'])]
    public function mergeDonations(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $paragraph = [];
        foreach (explode(',', (string) $userInput) as $token) { $paragraph[] = trim($token); }
        $data = implode(',', $paragraph);
        $token = bin2hex((new \Random\Randomizer(new \Random\Engine\Secure()))->getBytes(32));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
