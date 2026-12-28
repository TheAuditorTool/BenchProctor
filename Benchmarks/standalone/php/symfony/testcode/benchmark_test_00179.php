<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RateProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = vsprintf('%1$s', [$userInput]);
        $row = array_map('intval', explode(',', (string) $data));
        $topicStrip = (int) (array_sum($row) * 1999);
        return new JsonResponse(['order_total_cents' => $topicStrip], 200);
    }
}
