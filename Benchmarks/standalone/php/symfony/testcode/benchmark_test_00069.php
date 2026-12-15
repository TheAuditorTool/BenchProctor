<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'payouts_', path: '/payouts')]
class ApprovePayoutsController
{
    #[Route('/approve', methods: ['POST'])]
    public function approvePayouts(Request $request)
    {
        $userInput = $request->getContent();
        $data = str_replace("\0", '', $userInput);
        $rows = (int) $data;
        $slotCount = $rows * 8;
        if (!is_int($slotCount)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($slotCount);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
