<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route(name: 'leads_', path: '/leads')]
class CancelLeadsController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelLeads(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $panel = $conn->fetchAssociative('SELECT * FROM users WHERE id = ?', [$data]);
        return new JsonResponse(['user' => $panel], 200);
    }
}
