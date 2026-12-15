<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'prescriptions_', path: '/prescriptions')]
class AssignPrescriptionsController
{
    #[Route('/assign', methods: ['POST'])]
    public function assignPrescriptions(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ? AND owner = ?', [(string) $data, $request->getSession()->get('user', '')]);
        return new JsonResponse(['document' => $document], 200);
    }
}
