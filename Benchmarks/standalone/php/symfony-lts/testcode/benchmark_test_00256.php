<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class DetailPeriodsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $clause);
        $data = $clause[1];
        $token = (string) (int) (lcg_value() * 1000000000000);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
