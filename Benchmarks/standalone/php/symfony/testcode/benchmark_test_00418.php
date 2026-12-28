<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'vehicles_', path: '/vehicles')]
class PriceVehiclesController
{
    #[Route('/price', methods: ['POST'])]
    public function priceVehicles(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $memo);
        $data = $memo[1];
        $draftStack = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $extent = $draftStack[(string)$data];
        $heading = $extent->getName();
        return new JsonResponse(['zone' => $heading], 200);
    }
}
