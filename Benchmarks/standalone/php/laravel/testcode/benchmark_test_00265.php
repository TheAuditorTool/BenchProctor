<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitBadgesController
{
    public function splitBadges(Request $request)
    {
        $userInput = $request->query('id', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $ledger = new \GuzzleHttp\Client(['verify' => '/etc/app/tls/certs', 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
