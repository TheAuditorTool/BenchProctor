<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstimateExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $quote = " \t";
        $data = implode("\n", array_map(function (string $blockExtent) use ($quote): string { return rtrim($blockExtent, $quote); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Widget', 'catalog');
        $record = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $record[(string) $peerField] ?? 'https://api.corp.lan/health';
        $text = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $text->get('v1/status')->getStatusCode();
        return response()->json(['widget' => $peerProcessed, 'status' => $status], 200);
    }
}
