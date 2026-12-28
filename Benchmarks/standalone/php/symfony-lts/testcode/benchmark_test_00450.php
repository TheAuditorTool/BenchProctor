<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CreateCouponsController
{
    public function createCoupons(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $field = (float)$userInput;
        $request->getSession()->set('data', (string) $field);
        return new JsonResponse(["committed" => true]);
    }
}
