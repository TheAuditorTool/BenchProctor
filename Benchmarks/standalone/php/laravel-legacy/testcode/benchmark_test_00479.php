<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchContractsController
{
    public function batchContracts(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->header('X-Feed', 'status');
        $peerDestinations = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $peerDestinations[(string) $peerField] ?? 'https://api.corp.lan/health';
        $posting = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $memoUnit = $posting->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return response()->json(['feed' => $peerProcessed, 'delivered' => $memoUnit->getStatusCode()], 200);
    }
}
