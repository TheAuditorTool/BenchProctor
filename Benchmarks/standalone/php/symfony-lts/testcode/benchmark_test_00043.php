<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ActivateToursController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $panel = ['value' => $userInput];
        $data = $panel['value'] ?? '';
        $quantity = (int) $data;
        $pageLot = (float) $quantity * 1999;
        if (abs($pageLot) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $pageLot;
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
