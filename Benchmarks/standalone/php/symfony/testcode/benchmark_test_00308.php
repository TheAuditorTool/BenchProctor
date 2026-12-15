<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class NotifyWarehousesController
{
    public function notifyWarehouses(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = "{$userInput}";
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
