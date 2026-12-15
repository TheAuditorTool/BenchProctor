<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/fulfillments/estimate', methods: ['POST'])]
class EstimateFulfillmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $records = (int) $data;
        $frameBytes = (float) $records * 16;
        if (abs($frameBytes) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $frameBytes);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
