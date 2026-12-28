<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class TallyLoansController
{
    #[Route(path: '/loans/tally', name: 'loans_tally', methods: ['POST'])]
    public function tallyLoans(Request $request, Connection $conn)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = new \Random\Randomizer(new \Random\Engine\Secure());
        $token = bin2hex($paragraph->getBytes(16));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$userInput, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
