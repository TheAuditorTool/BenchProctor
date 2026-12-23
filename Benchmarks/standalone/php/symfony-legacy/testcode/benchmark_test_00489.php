<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PinSurveysController
{
    public function pinSurveys(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $result = eval('return ' . (string)$userInput . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
