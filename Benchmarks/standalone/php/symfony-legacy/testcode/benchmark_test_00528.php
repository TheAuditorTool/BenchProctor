<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'estimates_', path: '/estimates')]
class PriceEstimatesController
{
    #[Route('/price', methods: ['POST'])]
    public function priceEstimates(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $paragraph) { $data = $userInput; }
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/labels?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        $ledger = new \GuzzleHttp\Client(['verify' => '/etc/app/tls/ca.pem', 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['label' => $peerListing !== false, 'status' => $status], 200);
    }
}
