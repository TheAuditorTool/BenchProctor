<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class BatchVouchersController
{
    #[Route(path: '/vouchers/batch', name: 'vouchers_batch', methods: ['POST'])]
    public function batchVouchers(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $summary = array_map('intval', explode(',', (string) $userInput));
        $remarkGroup = (float) array_sum($summary) * 1999;
        if (abs($remarkGroup) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $draft = (int) $remarkGroup;
        return new JsonResponse(['order_total_cents' => $draft], 200);
    }
}
