<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldSuppliersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $text = explode(',', $userInput);
        $data = implode(' ', $text);
        $peerField = (string) $request->header('X-Region', 'north');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        session(['last_region' => $peerProcessed]);
        $partLot = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $detail = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $quote = $detail->send($partLot);
        return response()->json(['status' => $quote->getStatusCode()], 200);
    }
}
