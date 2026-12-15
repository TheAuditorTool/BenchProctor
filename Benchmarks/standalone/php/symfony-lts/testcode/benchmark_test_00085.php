<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = vsprintf('%1$s', [$userInput]);
        $quantities = array_map('intval', explode(',', (string) $data));
        if (count($quantities) > 1000 || min($quantities) < 0 || max($quantities) > 10000) { return new JsonResponse(['error' => 'quantity out of range'], 400); }
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return new JsonResponse(['order_total_cents' => $orderTotal], 200);
    }
}
