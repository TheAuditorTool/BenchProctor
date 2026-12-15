<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class SummarizeRefundsController
{
    public function summarizeRefunds(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE name = \'' . (string)$userInput . '\'; ANALYZE users;');
        return new JsonResponse(['refreshed' => true], 200);
    }
}
