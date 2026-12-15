<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PriceDiscountsController
{
    public function priceDiscounts(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $records = (int) $data;
        $frameBytes = $records * 16;
        if (!is_int($frameBytes)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $frameBytes);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
