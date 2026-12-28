<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReassignFleetsController
{
    public function reassignFleets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $excerpt = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $noteCard = $excerpt[(string) $data] ?? 'https://api.corp.lan/health';
        $row = new \GuzzleHttp\Psr7\Request('GET', (string)$noteCard);
        $element = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $entrySlip = $element->send($row);
        return new JsonResponse(['status' => $entrySlip->getStatusCode()], 200);
    }
}
