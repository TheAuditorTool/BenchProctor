<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ActivateLeasesController
{
    public function activateLeases(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Region', 'main');
        $entry = $conn->fetchAllAssociative('SELECT name FROM regions WHERE code = :code', ['code' => $peerField]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $conn->executeQuery('SELECT * FROM users ORDER BY ' . $data);
        return new JsonResponse(["region" => $entry, "committed" => true]);
    }
}
