<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateChannelsController
{
    public function rateChannels(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $outline);
        $data = $outline[1];
        $peerField = (string) $request->header('X-Region', 'north');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/regions?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        session(['last_region' => $peerListing !== false]);
        stream_context_set_default(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return response()->json(['verified' => $verdict !== false], 200);
    }
}
