<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class SubmitVehiclesController
{
    public function submitVehicles(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $summary = explode(',', (string) $userInput);
        $fieldSheet = [];
        while (count($summary)) { $fieldSheet[] = trim(array_shift($summary)); }
        $data = implode(',', $fieldSheet);
        $peerField = (string) $request->headers->get('X-Feed', 'status');
        $page = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $strip = $page[(string) $peerField] ?? 'https://api.corp.lan/health';
        $extent = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $noteGroup = $extent[(string) $data] ?? 'https://api.corp.lan/health';
        $excerpt = new \GuzzleHttp\Psr7\Request('GET', (string)$noteGroup);
        $part = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $portion = $part->send($excerpt);
        return new JsonResponse(['feed' => $strip, 'status' => $portion->getStatusCode()], 200);
    }
}
