<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class RateDiscountsController
{
    #[Route(path: '/discounts/rate', name: 'discounts_rate', methods: ['POST'])]
    public function rateDiscounts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $processed);
        return new JsonResponse(["committed" => true]);
    }
}
