<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'positions_', path: '/positions')]
class AssignPositionsController
{
    #[Route('/assign', methods: ['POST'])]
    public function assignPositions(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $note = (int) $userInput;
        $cardColumn = (float) $note * 1999;
        if (abs($cardColumn) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $card = (int) $cardColumn;
        return new JsonResponse(['line_total_cents' => $card], 200);
    }
}
