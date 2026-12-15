<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EstimateLessonsController
{
    public function estimateLessons(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
