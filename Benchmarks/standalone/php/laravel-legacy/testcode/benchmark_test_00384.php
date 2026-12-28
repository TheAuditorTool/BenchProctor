<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdateDispatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $outline = [];
        $outline[] = (string) $userInput;
        $data = implode('', $outline);
        $peerField = (string) $request->query('tag', 'general');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/tags?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        $ledger = new \GuzzleHttp\Client(['verify' => '/etc/app/tls/ca.pem', 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['tag' => $peerListing !== false, 'status' => $status], 200);
    }
}
