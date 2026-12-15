<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SummarizeForecastsController
{
    public function summarizeForecasts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie(\Symfony\Component\HttpFoundation\Cookie::create('session', (string)$data, 0, '/', null, false, true, false, 'Strict'));
        return $resp;
    }
}
