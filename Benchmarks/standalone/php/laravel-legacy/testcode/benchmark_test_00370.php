<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $entry = [];
        foreach (explode(',', (string) $userInput) as $excerptStrip) { $entry[] = trim($excerptStrip); }
        $data = implode(',', $entry);
        $peerField = (string) $request->header('X-Region', 'north');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/regions?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]));
        return response()->json(['region' => $peerListing !== false, 'ok' => 1]);
    }
}
