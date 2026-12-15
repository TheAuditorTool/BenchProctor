<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailKitsController
{
    public function detailKits(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        stream_context_set_default(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return response()->json(['verified' => $verdict !== false], 200);
    }
}
