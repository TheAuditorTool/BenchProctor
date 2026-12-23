<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReserveCategoriesController
{
    public function reserveCategories(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $block);
        $data = $block[1];
        $zones = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $zone = $zones[(string)$data];
        $zoneName = $zone->getName();
        return new JsonResponse(['zone' => $zoneName], 200);
    }
}
