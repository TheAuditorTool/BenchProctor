<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class CloseRentalsController
{
    #[Route(path: '/rentals/close', name: 'rentals_close', methods: ['POST'])]
    public function closeRentals(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = "{$userInput}";
        $ledger = new \GuzzleHttp\Client(['verify' => '/etc/app/tls/ca.pem', 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
