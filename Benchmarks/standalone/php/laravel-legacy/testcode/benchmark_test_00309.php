<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreLoansController
{
    public function restoreLoans(Request $request)
    {
        $userInput = $request->getContent();
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $ledger = new \GuzzleHttp\Client(['verify' => '/etc/app/tls/certs', 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
