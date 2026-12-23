<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RescheduleMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $fragment = explode(',', $userInput);
        $data = implode(' ', $fragment);
        $peerField = (string) $request->header('X-Region', 'north');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        session(['last_region' => $peerProcessed]);
        $blockField = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $draft = new \GuzzleHttp\Psr7\Request('GET', (string)$blockField);
        $passage = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $detail = $passage->send($draft);
        return response()->json(['status' => $detail->getStatusCode()], 200);
    }
}
