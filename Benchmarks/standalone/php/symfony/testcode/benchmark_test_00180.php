<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PauseDeliveriesController
{
    public function pauseDeliveries(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = vsprintf('%1$s', [$userInput]);
        $text = array_map('intval', explode(',', (string) $data));
        $itemRow = array_sum($text) * 1999;
        if (!is_int($itemRow)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['order_total_cents' => $itemRow], 200);
    }
}
