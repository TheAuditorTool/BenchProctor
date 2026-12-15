<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        setcookie('__Secure-session', (string)$userInput, ['expires' => 0, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
        return new JsonResponse(['ok' => 1], 200);
    }
}
