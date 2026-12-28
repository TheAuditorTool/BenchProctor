<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockReservationsController
{
    public function lockReservations(Request $request)
    {
        $userInput = $request->header('Host', '');
        $element = ['value' => $userInput];
        $data = $element['value'] ?? '';
        $peerField = (string) $request->query('tag', 'general');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/tags?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        session(['last_tag' => $peerListing !== false]);
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
