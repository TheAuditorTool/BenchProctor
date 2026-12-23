<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class CloseAppointmentsController
{
    #[Route(path: '/appointments/close', name: 'appointments_close', methods: ['POST'])]
    public function closeAppointments(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = substr((string) $userInput, 0, 1048576);
        $zones = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $zone = $zones[(string)$data];
        $zoneName = $zone->getName();
        return new JsonResponse(['zone' => $zoneName], 200);
    }
}
