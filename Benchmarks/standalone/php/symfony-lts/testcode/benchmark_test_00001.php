<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'appointments_', path: '/appointments')]
class TrackAppointmentsController
{
    #[Route('/track/{id<.+>}', methods: ['POST'])]
    public function trackAppointments(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $peerField = (string) $request->headers->get('X-Verbose', 'no');
        $column = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $userInput . "']/email)");
        return new JsonResponse(['verbose' => $column, 'email' => $email], 200);
    }
}
