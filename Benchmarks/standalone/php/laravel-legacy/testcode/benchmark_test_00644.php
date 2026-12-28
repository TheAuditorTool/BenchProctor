<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RatePaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $element = function ($titleLot): string { return trim((string) $titleLot); };
        $data = $element($userInput);
        $peerField = (string) $request->header('X-Label', 'standard');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/labels?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        stream_context_set_default(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return response()->json(['label' => $peerListing !== false, 'verified' => $verdict !== false], 200);
    }
}
