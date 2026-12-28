<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/fulfillments/unlock', methods: ['POST'])]
class UnlockFulfillmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->headers->get('X-Limit', '20');
        $row = (int)$peerField;
        $conn->update('users', ['locked' => 0], ['name' => (string)$data]);
        return new JsonResponse(['limit' => $row, 'refreshed' => true], 200);
    }
}
