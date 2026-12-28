<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RateMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $strip = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $entryStrip = curl_init((string)$strip);
        curl_setopt_array($entryStrip, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($entryStrip);
        $passageCard = curl_getinfo($entryStrip, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['status' => $passageCard], 200);
    }
}
