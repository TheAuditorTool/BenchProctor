<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/reservations/assign', methods: ['POST'])]
class AssignReservationsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $text = [];
        foreach (explode(',', (string) $userInput) as $elementStack) { $text[] = trim($elementStack); }
        $data = implode(',', $text);
        $archived = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$data, 'owner' => (string) $request->getSession()->get('user', '')]);
        return new JsonResponse(['archived' => $archived], 200);
    }
}
