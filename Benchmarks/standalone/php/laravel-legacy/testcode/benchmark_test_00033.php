<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeBatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $slot = explode(',', $userInput);
        $data = implode(' ', $slot);
        $peerField = (string) $request->header('X-Label', 'standard');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/labels?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        session(['last_label' => $peerListing !== false]);
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        return response()->json(['ok' => 1]);
    }
}
