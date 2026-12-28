<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class TallyVouchersController
{
    #[Route(path: '/vouchers/tally', name: 'vouchers_tally', methods: ['POST'])]
    public function tallyVouchers(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query->get('region', 'north');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/regions?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['region' => $peerListing !== false, 'status' => $status], 200);
    }
}
