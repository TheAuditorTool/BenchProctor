<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/enrollments/suspend', methods: ['POST'])]
class SuspendEnrollmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = vsprintf('%1$s', [$userInput]);
        $quantity = (int) $data;
        $widenedTotal = (float) $quantity * 1999;
        if (abs($widenedTotal) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $widenedTotal;
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
