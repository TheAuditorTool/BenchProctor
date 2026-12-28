<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class RestoreOrdersController
{
    #[Route(path: '/orders/restore', name: 'orders_restore', methods: ['POST'])]
    public function restoreOrders(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $content = preg_split('/\s+/', $userInput);
        $data = implode(' ', $content);
        $remarkSlip = array_map('intval', explode(',', (string) $data));
        $note = array_sum($remarkSlip) * 1999;
        if (!is_int($note)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['order_total_cents' => $note], 200);
    }
}
