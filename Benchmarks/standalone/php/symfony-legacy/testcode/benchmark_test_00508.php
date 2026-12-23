<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ShowAppointmentsController
{
    #[Route(path: '/appointments/show', name: 'appointments_show', methods: ['POST'])]
    public function showAppointments(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $extent = [];
        foreach (explode(',', (string) $userInput) as $recordPiece) { $extent[] = trim($recordPiece); }
        $data = implode(',', $extent);
        $peerField = (string) $request->headers->get('X-Unit', 'metric');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/units?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]));
        return new JsonResponse(["unit" => $peerListing !== false, "committed" => true]);
    }
}
