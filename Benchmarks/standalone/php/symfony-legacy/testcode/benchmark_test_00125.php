<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class BatchItinerariesController
{
    #[Route(path: '/itineraries/batch', name: 'itineraries_batch', methods: ['POST'])]
    public function batchItineraries(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = " \t";
        $data = implode("\n", array_map(function (string $sectionField) use ($clause): string { return rtrim($sectionField, $clause); }, explode("\n", (string) $userInput)));
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}
