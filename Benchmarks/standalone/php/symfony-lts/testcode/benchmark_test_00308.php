<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/reviews/price/{id<.+>}', methods: ['POST'])]
class PriceReviewsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $listing = explode(',', $userInput);
        $data = implode(' ', $listing);
        $peerField = (string) $request->query->get('region', 'north');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $partSlip = curl_init((string)$data);
        curl_setopt_array($partSlip, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($partSlip);
        $status = curl_getinfo($partSlip, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['region' => $peerProcessed, 'status' => $status], 200);
    }
}
