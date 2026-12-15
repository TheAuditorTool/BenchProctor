<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstimateTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
