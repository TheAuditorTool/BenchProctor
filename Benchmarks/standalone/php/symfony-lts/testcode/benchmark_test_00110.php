<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SplitTripsController
{
    #[Route(path: '/trips/split', name: 'trips_split', methods: ['POST'])]
    public function splitTrips(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $note = $catalog->getElementById((string)$userInput);
        $excerptCard = $note->getAttribute('price');
        return new JsonResponse(['price' => $excerptCard], 200);
    }
}
