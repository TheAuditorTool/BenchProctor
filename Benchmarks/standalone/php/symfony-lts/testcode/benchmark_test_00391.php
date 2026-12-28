<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PauseSurveysController
{
    public function pauseSurveys(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sentence = explode(',', $userInput);
        $data = implode(' ', $sentence);
        $peerField = (string) $request->query->get('region', 'north');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $passageRow = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $snapshot = curl_init((string)$passageRow);
        curl_setopt_array($snapshot, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($snapshot);
        $status = curl_getinfo($snapshot, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['region' => $peerProcessed, 'status' => $status], 200);
    }
}
