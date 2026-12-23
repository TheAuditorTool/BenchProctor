<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldWishlistsController
{
    public function holdWishlists(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query('region', 'north');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/regions?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]));
        return response()->json(['region' => $peerListing !== false, 'ok' => 1]);
    }
}
