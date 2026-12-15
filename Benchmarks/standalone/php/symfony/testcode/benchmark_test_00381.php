<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TallyCouponsController
{
    public function tallyCoupons(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        $data = (!empty($userInput)) ? $userInput : '';
        setcookie('session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => false, 'httponly' => true, 'samesite' => 'Strict']);
        return new JsonResponse(['ok' => 1], 200);
    }
}
