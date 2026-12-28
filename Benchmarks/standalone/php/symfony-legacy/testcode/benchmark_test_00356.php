<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CreateSurveysController
{
    public function createSurveys(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $quote): string => strtoupper($quote[0]), (string) $userInput);
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict');
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie($sessionCookie);
        return $resp;
    }
}
