<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ListDonationsController
{
    public function listDonations(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $quote = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $quote->payload;
        $peerField = (string) $request->query('unit', 'metric');
        $summaryPage = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($summaryPage->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_unit' => $peerField]);
        $excerpt = (float)$data;
        \Illuminate\Support\Facades\Session::put(['data' => (string) $excerpt, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
