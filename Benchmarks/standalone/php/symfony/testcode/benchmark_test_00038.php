<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishParcelsController
{
    public function publishParcels(Request $request)
    {
        $userInput = $request->getContent();
        $data = base64_decode($userInput);
        $quantity = (int) $data;
        $lineTotal = $quantity * 1999;
        if (!is_int($lineTotal)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
