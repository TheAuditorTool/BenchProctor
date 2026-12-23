<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyFleetsController
{
    public function notifyFleets(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = "{$userInput}";
        $hashCtx = hash_init('sha256', HASH_HMAC, (string) getenv('DIGEST_KEY'));
        hash_update($hashCtx, (string)$data);
        $digest = hash_final($hashCtx);
        return response()->json(['digest' => $digest], 200);
    }
}
