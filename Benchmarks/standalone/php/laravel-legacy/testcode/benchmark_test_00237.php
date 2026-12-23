<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $draft = " \t";
        $data = implode("\n", array_map(function (string $extentItem) use ($draft): string { return rtrim($extentItem, $draft); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Widget', 'catalog');
        $record = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $record[(string) $peerField] ?? 'https://api.corp.lan/health';
        $passage = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $quote = new \GuzzleHttp\Client(['base_uri' => (string)$passage, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $quote->get('v1/status')->getStatusCode();
        return response()->json(['widget' => $peerProcessed, 'status' => $status], 200);
    }
}
