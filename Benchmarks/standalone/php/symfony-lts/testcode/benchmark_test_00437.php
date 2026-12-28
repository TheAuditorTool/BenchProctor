<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'listings_', path: '/listings')]
class LockListingsController
{
    #[Route('/lock', methods: ['POST'])]
    public function lockListings(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $ledger = new \GuzzleHttp\Client(['verify' => true, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
