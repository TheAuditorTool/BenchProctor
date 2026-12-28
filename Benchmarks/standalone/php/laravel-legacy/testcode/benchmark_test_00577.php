<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SplitVenuesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $phrase = [];
        foreach (explode(',', (string) $userInput) as $remarkLine) { $phrase[] = trim($remarkLine); }
        $data = implode(',', $phrase);
        $peerField = (string) $request->header('X-View', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $noticeRecord = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        \Illuminate\Support\Facades\Session::put(['data' => (string) $noticeRecord, 'data_updated_at' => time()]);
        return response()->json(['view' => $peerField, 'ok' => 1]);
    }
}
