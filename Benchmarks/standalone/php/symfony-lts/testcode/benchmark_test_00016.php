<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'rentals_', path: '/rentals')]
class SummarizeRentalsController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizeRentals(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $remark = (float)$userInput;
        $result = eval('return ' . (string)$remark . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
