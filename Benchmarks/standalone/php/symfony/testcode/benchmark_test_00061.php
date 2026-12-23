<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'timesheets_', path: '/timesheets')]
class PlanTimesheetsController
{
    #[Route('/plan', methods: ['POST'])]
    public function planTimesheets(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $text = explode(',', $userInput);
        $data = implode(' ', $text);
        $elementPiece = array_map('intval', explode(',', (string) $data));
        $part = (float) array_sum($elementPiece) * 1999;
        if (abs($part) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $record = (int) $part;
        return new JsonResponse(['order_total_cents' => $record], 200);
    }
}
