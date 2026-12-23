<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignSuppliersController
{
    public function assignSuppliers(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tile = " \t";
        $data = implode("\n", array_map(function (string $pieceRow) use ($tile): string { return rtrim($pieceRow, $tile); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Label', 'standard');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/labels?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        session(['last_label' => $peerListing !== false]);
        stream_context_set_default(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return response()->json(['verified' => $verdict !== false], 200);
    }
}
