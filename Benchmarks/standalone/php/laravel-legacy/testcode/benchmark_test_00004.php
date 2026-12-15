<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendLocationsController
{
    public function extendLocations(Request $request)
    {
        $userInput = $request->query('id', '');
        $data = sprintf('%s', $userInput);
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
