<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CloseDeliveriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $cell = [];
        foreach (explode(',', (string) $userInput) as $titleRow) { $cell[] = trim($titleRow); }
        $data = implode(',', $cell);
        $peerField = (string) $request->header('X-Feed', 'status');
        $peerDestinations = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $peerDestinations[(string) $peerField] ?? 'https://api.corp.lan/health';
        $posting = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $draft = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $block = $draft->send($posting);
        return response()->json(['feed' => $peerProcessed, 'status' => $block->getStatusCode()], 200);
    }
}
