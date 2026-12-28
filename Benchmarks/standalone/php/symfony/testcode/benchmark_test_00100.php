<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ActivateTransfersController
{
    public function activateTransfers(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        ['value' => $data] = ['value' => $userInput];
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie(\Symfony\Component\HttpFoundation\Cookie::create('__Secure-session', (string)$data, 0, '/', null, true, true, false, 'Strict'));
        return $resp;
    }
}
