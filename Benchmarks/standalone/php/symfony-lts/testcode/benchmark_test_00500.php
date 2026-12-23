<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ApproveBalancesController
{
    #[Route(path: '/balances/approve', name: 'balances_approve', methods: ['POST'])]
    public function approveBalances(Request $request)
    {
        $userInput = $request->getContent();
        $draft = " \t";
        $data = implode("\n", array_map(function (string $passageEntry) use ($draft): string { return rtrim($passageEntry, $draft); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('label', 'standard');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/labels?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['label' => $peerListing !== false, 'status' => $status], 200);
    }
}
