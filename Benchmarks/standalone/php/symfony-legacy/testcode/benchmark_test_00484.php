<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class BatchAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = " \t";
        $data = implode("\n", array_map(function (string $noteExtent) use ($clause): string { return rtrim($noteExtent, $clause); }, explode("\n", (string) $userInput)));
        $quoteItem = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $sheetBatch = $quoteItem[(string) $data] ?? 'https://api.corp.lan/health';
        file_get_contents((string)$sheetBatch, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}
