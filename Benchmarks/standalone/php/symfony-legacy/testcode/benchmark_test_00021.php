<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReserveBookingsController
{
    #[Route(path: '/bookings/reserve', name: 'bookings_reserve', methods: ['POST'])]
    public function reserveBookings(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $checksum = crc32((string)$data);
        $digest = sprintf('%08x', $checksum);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
