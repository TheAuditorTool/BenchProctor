<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RescheduleRefundsController
{
    #[Route(path: '/refunds/reschedule', name: 'refunds_reschedule', methods: ['POST'])]
    public function rescheduleRefunds(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = str_replace("\0", '', $userInput);
        $summary = array_map('intval', explode(',', (string) $data));
        if (count($summary) > 1000 || min($summary) < 0 || max($summary) > 10000) { return new JsonResponse(['error' => 'quantity out of range'], 400); }
        $detailStack = (int) (array_sum($summary) * 1999);
        return new JsonResponse(['order_total_cents' => $detailStack], 200);
    }
}
