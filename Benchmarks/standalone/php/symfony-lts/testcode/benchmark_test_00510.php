<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'locations_', path: '/locations')]
class HoldLocationsController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdLocations(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $text = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $text['value'];
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}
