<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RateLocationsController
{
    #[Route(path: '/locations/rate', name: 'locations_rate', methods: ['POST'])]
    public function rateLocations(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
