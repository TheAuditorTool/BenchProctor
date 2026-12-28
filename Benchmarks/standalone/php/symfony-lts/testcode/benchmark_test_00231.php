<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/tasks/detail', methods: ['POST'])]
class DetailTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $segment = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $segment['value'];
        $slotEntry = (int) $data;
        $summary = (float) $slotEntry * 1999;
        if (abs($summary) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $textSheet = (int) $summary;
        return new JsonResponse(['line_total_cents' => $textSheet], 200);
    }
}
