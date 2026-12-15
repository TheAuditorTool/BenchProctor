<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ConfirmTimesheetsController
{
    public function confirmTimesheets(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $requested = (int) $data;
        $widened = (float) $requested + 1;
        if (abs($widened) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'request too large'], 400); }
        $allocated = (int) $widened;
        return new JsonResponse(['allocated' => $allocated], 200);
    }
}
