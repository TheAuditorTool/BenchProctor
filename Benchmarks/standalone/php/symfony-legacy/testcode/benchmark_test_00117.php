<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PriceLocationsController
{
    public function priceLocations(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->set('Set-Cookie', '__Host-session=' . rawurlencode((string)$userInput) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $resp;
    }
}
