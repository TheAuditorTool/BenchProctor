<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RankSeasonsController
{
    public function rankSeasons(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $quantities = array_map('intval', explode(',', (string) $data));
        $widenedTotal = (float) array_sum($quantities) * 1999;
        if (abs($widenedTotal) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $widenedTotal;
        return new JsonResponse(['order_total_cents' => $orderTotal], 200);
    }
}
