<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RateWorkordersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $quote = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $topicGroup = $quote[(string) $data] ?? 'https://api.corp.lan/health';
        $passage = new \GuzzleHttp\Psr7\Request('GET', (string)$topicGroup);
        $text = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $detail = $text->send($passage);
        return response()->json(['status' => $detail->getStatusCode()], 200);
    }
}
