<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'reservations_', path: '/reservations')]
class BatchReservationsController
{
    #[Route('/batch', methods: ['POST'])]
    public function batchReservations(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = array_values(array_filter([$userInput, null], fn ($notice) => $notice !== null))[0];
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie(\Symfony\Component\HttpFoundation\Cookie::create('session', (string)$data, 0, '/', null, true, true, false, 'Strict'));
        return $resp;
    }
}
