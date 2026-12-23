<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimateTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/labels?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        $request->getSession()->set('last_label', $peerListing !== false);
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        return new JsonResponse(["committed" => true]);
    }
}
