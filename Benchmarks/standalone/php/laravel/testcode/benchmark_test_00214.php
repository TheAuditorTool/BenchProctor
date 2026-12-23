<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReserveReturnsController
{
    public function reserveReturns(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        $peerField = (string) $request->header('X-Feed', 'status');
        $section = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $section[(string) $peerField] ?? 'https://api.corp.lan/health';
        $titleCard = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $item = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $column = $item->send($titleCard);
        return response()->json(['feed' => $peerProcessed, 'status' => $column->getStatusCode()], 200);
    }
}
