<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizePositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = explode(',', $userInput);
        $data = implode(' ', $clause);
        $peerField = (string) $request->query('unit', 'metric');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/units?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return response()->json(['unit' => $peerListing !== false, 'verified' => $verdict !== false], 200);
    }
}
