<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitGuestsController
{
    public function submitGuests(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = " \t";
        $data = implode("\n", array_map(function (string $sheetEntry) use ($part): string { return rtrim($sheetEntry, $part); }, explode("\n", (string) $userInput)));
        $strip = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $page = new \GuzzleHttp\Client(['base_uri' => (string)$strip, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $page->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
