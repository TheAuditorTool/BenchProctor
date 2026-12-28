<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class TrackDriversController
{
    #[Route(path: '/drivers/track', name: 'drivers_track', methods: ['POST'])]
    public function trackDrivers(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $summaryPanel = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        file_get_contents((string)$summaryPanel, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}
