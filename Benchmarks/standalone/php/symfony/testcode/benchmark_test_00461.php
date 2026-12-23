<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitGrantsController
{
    public function submitGrants(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        if (!preg_match('#^[^<>]+$#D', $userInput)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        file_put_contents('output.csv', (string)$userInput . ',data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
