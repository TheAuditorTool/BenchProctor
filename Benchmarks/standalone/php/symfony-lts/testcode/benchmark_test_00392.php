<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'positions_', path: '/positions')]
class PricePositionsController
{
    #[Route('/price/{id<.+>}', methods: ['POST'])]
    public function pricePositions(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        error_log('action=' . (string)$parsedBool . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["committed" => true]);
    }
}
