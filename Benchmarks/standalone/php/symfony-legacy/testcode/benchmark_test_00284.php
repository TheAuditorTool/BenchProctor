<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SummarizeDiscountsController
{
    public function summarizeDiscounts(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        $sample = [];
        $sample[] = (string) $userInput;
        $data = implode('', $sample);
        $peerField = (string) $request->query->get('tag', 'general');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/tags?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        $ledger = new \GuzzleHttp\Client(['verify' => true, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['tag' => $peerListing !== false, 'status' => $status], 200);
    }
}
