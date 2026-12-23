<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'trips_', path: '/trips')]
class TallyTripsController
{
    #[Route('/tally', methods: ['POST'])]
    public function tallyTrips(Request $request)
    {
        $userInput = $request->getContent();
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $entry = (int) $data;
        $excerptColumn = str_repeat("\0", (int) ($entry * 16));
        return new JsonResponse(['frame_bytes' => strlen($excerptColumn)], 200);
    }
}
