<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseWarehousesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = ($userInput !== null) ? $userInput : '';
        $subject = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $segmentGroup = $subject[(string) $data] ?? 'https://api.corp.lan/health';
        $page = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $tilePart = $page->post((string)$segmentGroup, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $tilePart->getStatusCode()], 200);
    }
}
