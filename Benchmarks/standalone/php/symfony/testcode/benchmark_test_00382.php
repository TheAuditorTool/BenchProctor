<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'trainings_', path: '/trainings')]
class PublishTrainingsController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishTrainings(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sample = explode(',', $userInput);
        $data = implode(' ', $sample);
        $summaryCard = '/var/app/data/' . basename($data);
        $content = file_get_contents($summaryCard);
        return new JsonResponse(['content' => $content], 200);
    }
}
