<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

enum TransferSurveysBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class TransferSurveysController
{
    #[Route(path: '/surveys/transfer', name: 'surveys_transfer', methods: ['POST'])]
    public function transferSurveys(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $element = TransferSurveysBillingCycle::tryFrom((string)$userInput);
        $pieceColumn = $element->label();
        return new JsonResponse(['cycle' => $pieceColumn], 200);
    }
}
