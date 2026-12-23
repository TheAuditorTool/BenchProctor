<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class PublishBenefitsController
{
    #[Route(path: '/benefits/publish', name: 'benefits_publish', methods: ['POST'])]
    public function publishBenefits(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $quantity = (int) $data;
        $lineTotal = $quantity * 1999;
        if (!is_int($lineTotal)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
