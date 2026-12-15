<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'seasons_', path: '/seasons')]
class CloseSeasonsController
{
    #[Route('/close', methods: ['POST'])]
    public function closeSeasons(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $zones = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $zone = $zones[(string)$data];
        $zoneName = $zone->getName();
        return new JsonResponse(['zone' => $zoneName], 200);
    }
}
