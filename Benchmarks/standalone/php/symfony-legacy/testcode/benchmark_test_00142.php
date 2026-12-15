<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'promotions_', path: '/promotions')]
class ShowPromotionsController
{
    #[Route('/show', methods: ['POST'])]
    public function showPromotions(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = substr((string) $userInput, 0, 1048576);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return new JsonResponse(['order_total_cents' => $orderTotal], 200);
    }
}
