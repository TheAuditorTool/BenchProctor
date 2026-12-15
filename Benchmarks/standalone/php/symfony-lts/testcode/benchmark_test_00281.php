<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'forecasts_', path: '/forecasts')]
class PinForecastsController
{
    #[Route('/pin', methods: ['POST'])]
    public function pinForecasts(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = sprintf('%s', $userInput);
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict');
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie($sessionCookie);
        return $resp;
    }
}
