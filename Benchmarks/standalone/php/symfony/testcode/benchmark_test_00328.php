<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class HoldSurveysController
{
    #[Route(path: '/surveys/hold', name: 'surveys_hold', methods: ['POST'])]
    public function holdSurveys(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $removed = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $removed], 200);
    }
}
