<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendContractsController
{
    public function suspendContracts(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        $sentence = ['value' => $userInput];
        $data = $sentence['value'] ?? '';
        $peerField = (string) $request->header('X-Unit', 'metric');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/units?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return response()->json(['unit' => $peerListing !== false, 'verified' => $verdict !== false], 200);
    }
}
