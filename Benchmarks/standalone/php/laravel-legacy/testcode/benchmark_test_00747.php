<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackRefundsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $posting = [];
        foreach (explode(',', (string) $userInput) as $sampleLot) { $posting[] = trim($sampleLot); }
        $data = implode(',', $posting);
        $peerField = (string) $request->header('X-Feed', 'status');
        $peerDestinations = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $peerDestinations[(string) $peerField] ?? 'https://api.corp.lan/health';
        $block = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $entry = new \GuzzleHttp\Psr7\Request('GET', (string)$block);
        $clauseItem = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $fieldRow = $clauseItem->send($entry);
        return response()->json(['feed' => $peerProcessed, 'status' => $fieldRow->getStatusCode()], 200);
    }
}
