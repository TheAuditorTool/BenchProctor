<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'discounts_', path: '/discounts')]
class PlanDiscountsController
{
    #[Route('/plan', methods: ['POST'])]
    public function planDiscounts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = sprintf('%s', $userInput);
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
