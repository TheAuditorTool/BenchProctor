<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class PublishPeriodsController
{
    #[Route(path: '/periods/publish', name: 'periods_publish', methods: ['POST'])]
    public function publishPeriods(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $topic = $conn->delete('documents', ['id' => (int)$data, 'owner' => (string) $request->getSession()->get('user', '')]);
        return new JsonResponse(['removed' => $topic], 200);
    }
}
