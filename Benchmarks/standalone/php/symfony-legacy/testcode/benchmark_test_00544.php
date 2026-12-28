<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'bookings_', path: '/bookings')]
class RankBookingsController
{
    #[Route('/rank', methods: ['POST'])]
    public function rankBookings(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $item): string => strtoupper($item[0]), (string) $userInput);
        $memoItem = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $tile = $memoItem[(string) $data] ?? 'https://api.corp.lan/health';
        $title = new \GuzzleHttp\Psr7\Request('GET', (string)$tile);
        $clause = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $titleSheet = $clause->send($title);
        return new JsonResponse(['status' => $titleSheet->getStatusCode()], 200);
    }
}
