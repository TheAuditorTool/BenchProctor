<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'deliveries_', path: '/deliveries')]
class PrioritizeDeliveriesController
{
    #[Route('/prioritize', methods: ['POST'])]
    public function prioritizeDeliveries(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $card = explode(',', $userInput);
        $data = implode(' ', $card);
        $rows = (int) $data;
        $recordBatch = (float) $rows * 8;
        if (abs($recordBatch) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $recordBatch);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
