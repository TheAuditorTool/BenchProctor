<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendContractsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($panel) => $panel !== null))[0];
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return response()->json(['verified' => $verdict !== false], 200);
    }
}
