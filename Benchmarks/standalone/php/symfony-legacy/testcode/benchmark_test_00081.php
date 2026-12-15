<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CreateStoresController
{
    public function createStores(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        $quantity = (int) $data;
        $lineTotal = $quantity * 1999;
        if (!is_int($lineTotal)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
