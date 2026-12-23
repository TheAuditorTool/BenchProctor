<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class AssignDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->headers->get('X-Region', 'north');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/regions?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]));
        return new JsonResponse(["region" => $peerListing !== false, "committed" => true]);
    }
}
