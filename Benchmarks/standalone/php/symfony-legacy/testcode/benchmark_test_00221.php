<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ConfirmPayoutsController
{
    public function confirmPayouts(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $section = [];
        foreach (explode(',', (string) $userInput) as $fragmentSheet) { $section[] = trim($fragmentSheet); }
        $data = implode(',', $section);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = array_sum($quantities) * 1999;
        if (!is_int($orderTotal)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['order_total_cents' => $orderTotal], 200);
    }
}
