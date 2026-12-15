<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class UnlockProgramsController
{
    #[Route(path: '/programs/unlock', name: 'programs_unlock', methods: ['POST'])]
    public function unlockPrograms(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        $conn->executeQuery('SELECT * FROM users WHERE ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$data) . ' = 1');
        return new JsonResponse(["committed" => true]);
    }
}
