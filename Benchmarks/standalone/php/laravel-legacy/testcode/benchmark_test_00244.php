<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowPricesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $outline = explode(',', (string) $userInput);
        $topicField = [];
        while (count($outline)) { $topicField[] = trim(array_shift($outline)); }
        $data = implode(',', $topicField);
        $ledger = new \GuzzleHttp\Client(['verify' => '/etc/app/tls/ca.pem', 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
