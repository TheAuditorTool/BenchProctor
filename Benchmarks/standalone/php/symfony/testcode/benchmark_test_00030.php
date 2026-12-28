<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class AssignItinerariesController
{
    #[Route(path: '/itineraries/assign', name: 'itineraries_assign', methods: ['POST'])]
    public function assignItineraries(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $strip = preg_split('/\s+/', $userInput);
        $data = implode(' ', $strip);
        $digest = hash('md5', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
