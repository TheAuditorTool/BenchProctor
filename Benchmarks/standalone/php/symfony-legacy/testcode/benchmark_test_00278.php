<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class FinalizeVehiclesController
{
    public function finalizeVehicles(Request $request)
    {
        $userInput = $request->request->get('field', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $portion);
        $data = $portion[1];
        $slotItem = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $strip = new \GuzzleHttp\Psr7\Request('GET', (string)$slotItem);
        $part = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $summary = $part->send($strip);
        return new JsonResponse(['status' => $summary->getStatusCode()], 200);
    }
}
