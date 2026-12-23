<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DuplicateAllocationsController
{
    public function duplicateAllocations(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $title = array_map('intval', explode(',', (string) $data));
        $cellRow = array_sum($title) * 1999;
        if (!is_int($cellRow)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['order_total_cents' => $cellRow], 200);
    }
}
