<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RescheduleLoansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($content) => $content !== null))[0];
        $peerField = (string) $request->query('label', 'standard');
        $headingEntry = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($headingEntry->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Session::put(['data' => (string) $data, 'data_updated_at' => time()]);
        return response()->json(['label' => $peerField, 'ok' => 1]);
    }
}
