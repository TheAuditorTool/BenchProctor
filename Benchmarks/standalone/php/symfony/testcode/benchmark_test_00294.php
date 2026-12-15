<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'surveys_', path: '/surveys')]
class UpdateSurveysController
{
    #[Route('/update', methods: ['POST'])]
    public function updateSurveys(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $userInput)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $userInput;
        $request->getSession()->set('data', (string) $processed);
        return new JsonResponse(["committed" => true]);
    }
}
