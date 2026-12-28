<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldDeliveriesController
{
    public function holdDeliveries(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        $peerField = (string) $request->header('X-Region', 'north');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/regions?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        $ledger = new \GuzzleHttp\Client(['verify' => '/etc/app/tls/certs', 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$userInput]])->getStatusCode();
        return response()->json(['region' => $peerListing !== false, 'status' => $status], 200);
    }
}
