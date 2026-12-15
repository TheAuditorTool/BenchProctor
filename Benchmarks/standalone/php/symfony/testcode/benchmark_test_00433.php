<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'warehouses_', path: '/warehouses')]
class ShowWarehousesController
{
    #[Route('/show', methods: ['POST'])]
    public function showWarehouses(Request $request)
    {
        $userInput = $request->getContent();
        $data = ($userInput !== null) ? $userInput : '';
        $quantity = (int) $data;
        $widenedTotal = (float) $quantity * 1999;
        if (abs($widenedTotal) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $widenedTotal;
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
