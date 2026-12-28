<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'leases_', path: '/leases')]
class PauseLeasesController
{
    #[Route('/pause', methods: ['POST'])]
    public function pauseLeases(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = array_values(array_filter([$userInput, null], fn ($quote) => $quote !== null))[0];
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie(\Symfony\Component\HttpFoundation\Cookie::create('session', (string)$data, 0, '/', null, false, true, false, 'Strict'));
        return $resp;
    }
}
