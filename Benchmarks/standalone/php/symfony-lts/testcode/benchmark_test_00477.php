<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PinTripsController
{
    #[Route(path: '/trips/pin', name: 'trips_pin', methods: ['POST'])]
    public function pinTrips(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $checksum = crc32((string)$data);
        $digest = sprintf('%08x', $checksum);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
