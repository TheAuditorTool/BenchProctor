<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SubmitPeriodsController
{
    #[Route(path: '/periods/submit', name: 'periods_submit', methods: ['POST'])]
    public function submitPeriods(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        $destinations = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $processed = $destinations[(string) $data] ?? 'https://api.corp.lan/health';
        $partner = new \GuzzleHttp\Client(['base_uri' => (string)$processed, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $partner->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
