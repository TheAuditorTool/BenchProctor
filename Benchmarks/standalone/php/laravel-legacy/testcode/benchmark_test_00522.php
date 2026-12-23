<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveProposalsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $piece);
        $data = $piece[1];
        $peerField = (string) $request->query('label', 'standard');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/labels?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        return response()->json(['label' => $peerListing !== false, 'ok' => 1]);
    }
}
