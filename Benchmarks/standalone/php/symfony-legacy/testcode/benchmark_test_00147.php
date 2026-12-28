<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'leases_', path: '/leases')]
class RateLeasesController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateLeases(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = " \t";
        $data = implode("\n", array_map(function (string $recordPiece) use ($paragraph): string { return rtrim($recordPiece, $paragraph); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Tag', 'general');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/tags?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['tag' => $peerListing !== false, 'status' => $status], 200);
    }
}
