<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'reservations_', path: '/reservations')]
class ApproveReservationsController
{
    #[Route('/approve', methods: ['POST'])]
    public function approveReservations(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = "{$userInput}";
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}
