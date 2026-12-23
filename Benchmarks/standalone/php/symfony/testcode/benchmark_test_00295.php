<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SplitBranchesController
{
    #[Route(path: '/branches/split', name: 'branches_split', methods: ['POST'])]
    public function splitBranches(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $extent);
        $data = $extent[1];
        $zones = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $zone = $zones[(string)$data] ?? new \DateTimeZone('UTC');
        $zoneName = $zone->getName();
        return new JsonResponse(['zone' => $zoneName], 200);
    }
}
