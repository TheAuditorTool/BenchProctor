<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'prescriptions_', path: '/prescriptions')]
class SummarizePrescriptionsController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizePrescriptions(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $card = [];
        $card[] = (string) $userInput;
        $data = implode('', $card);
        $tileLine = array_map('intval', explode(',', (string) $data));
        $caption = (float) array_sum($tileLine) * 1999;
        if (abs($caption) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $captionSlip = (int) $caption;
        return new JsonResponse(['order_total_cents' => $captionSlip], 200);
    }
}
