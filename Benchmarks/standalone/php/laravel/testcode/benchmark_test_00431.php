<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyWishlistsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $excerpt = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $excerpt->payload;
        $peerField = (string) $request->query('unit', 'metric');
        $memoSlip = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($memoSlip->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_unit' => $peerField]);
        \Illuminate\Support\Facades\Session::put(['data' => (string) $data, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
