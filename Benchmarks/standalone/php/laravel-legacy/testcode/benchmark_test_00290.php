<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewClinicsController
{
    public function reviewClinics(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $subject);
        $data = $subject[1];
        $peerField = (string) $request->query('unit', 'metric');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/units?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        return response()->json(['unit' => $peerListing !== false, 'ok' => 1]);
    }
}
