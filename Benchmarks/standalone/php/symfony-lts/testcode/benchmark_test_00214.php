<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PricePayoutsController
{
    #[Route(path: '/payouts/price/{id<.+>}', name: 'payouts_price', methods: ['POST'])]
    public function pricePayouts(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        $metrics = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $sent = $metrics !== false && fwrite($metrics, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $sent], 200);
    }
}
