<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PinClaimsController
{
    public function pinClaims(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $cell = preg_split('/\s+/', $userInput);
        $data = implode(' ', $cell);
        $slotField = array_map('intval', explode(',', (string) $data));
        $excerpt = (int) (array_sum($slotField) * 1999);
        return new JsonResponse(['order_total_cents' => $excerpt], 200);
    }
}
