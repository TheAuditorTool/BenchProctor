<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        $peerField = (string) $request->header('X-Feed', 'status');
        $piece = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $piece[(string) $peerField] ?? 'https://api.corp.lan/health';
        $titleRecord = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $column = $titleRecord[(string) $data] ?? 'https://api.corp.lan/health';
        $memo = new \GuzzleHttp\Psr7\Request('GET', (string)$column);
        $tile = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $stripPage = $tile->send($memo);
        return response()->json(['feed' => $peerProcessed, 'status' => $stripPage->getStatusCode()], 200);
    }
}
