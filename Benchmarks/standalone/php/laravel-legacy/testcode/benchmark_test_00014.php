<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmPackagesController
{
    public function confirmPackages(Request $request)
    {
        $userInput = $request->header('Host', '');
        $piece = explode(',', (string) $userInput);
        $passageSheet = [];
        while (count($piece)) { $passageSheet[] = trim(array_shift($piece)); }
        $data = implode(',', $passageSheet);
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
