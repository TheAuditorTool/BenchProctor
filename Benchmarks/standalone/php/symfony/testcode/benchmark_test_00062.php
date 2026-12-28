<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/forecasts/reserve', methods: ['POST'])]
class ReserveForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $part = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $stripLot = new \GuzzleHttp\Psr7\Request('GET', (string)$part);
        $detailCard = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $paragraphField = $detailCard->send($stripLot);
        return new JsonResponse(['status' => $paragraphField->getStatusCode()], 200);
    }
}
