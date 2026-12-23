<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleDevicesController
{
    public function rescheduleDevices(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $caption = [];
        foreach (explode(',', (string) $userInput) as $clauseColumn) { $caption[] = trim($clauseColumn); }
        $data = implode(',', $caption);
        $peerField = (string) $request->query('tag', 'general');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/tags?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        $ledger = new \GuzzleHttp\Client(['verify' => '/etc/app/tls/ca.pem', 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['tag' => $peerListing !== false, 'status' => $status], 200);
    }
}
