<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/purchases/close', methods: ['POST'])]
class ClosePurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = vsprintf('%1$s', [$userInput]);
        $topic = (int) $data;
        $cardPiece = $topic * 1999;
        if (!is_int($cardPiece)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['line_total_cents' => $cardPiece], 200);
    }
}
