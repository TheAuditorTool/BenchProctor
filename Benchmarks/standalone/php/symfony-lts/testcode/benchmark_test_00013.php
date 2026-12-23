<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'plans_', path: '/plans')]
class ClosePlansController
{
    #[Route('/close', methods: ['POST'])]
    public function closePlans(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $sample): string => strtoupper($sample[0]), (string) $userInput);
        $fieldSlip = $conn->executeStatement('UPDATE users SET locked = 1 WHERE ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$data) . ' = 1');
        return new JsonResponse(['updated' => $fieldSlip], 200);
    }
}
