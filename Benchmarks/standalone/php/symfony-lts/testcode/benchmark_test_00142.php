<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tickets_', path: '/tickets')]
class RankTicketsController
{
    #[Route('/rank', methods: ['POST'])]
    public function rankTickets(Request $request)
    {
        $userInput = $request->getContent();
        $panel = ['value' => $userInput];
        $data = $panel['value'] ?? '';
        $rows = (int) $data;
        $panelField = (float) $rows * 8;
        if (abs($panelField) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $panelField);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
