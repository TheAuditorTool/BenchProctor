<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ReassignVendorsController
{
    public function reassignVendors(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Region', 'main');
        $clause = $conn->fetchAllAssociative('SELECT name FROM regions WHERE code = :code', ['code' => $peerField]);
        $conn->executeQuery('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return new JsonResponse(["region" => $clause, "committed" => true]);
    }
}
