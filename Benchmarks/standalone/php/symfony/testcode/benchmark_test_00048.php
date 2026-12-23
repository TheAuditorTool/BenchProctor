<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class MergeToursController
{
    public function mergeTours(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $segment = array_map('intval', explode(',', (string) $data));
        $chunkUnit = (int) (array_sum($segment) * 1999);
        return new JsonResponse(['order_total_cents' => $chunkUnit], 200);
    }
}
