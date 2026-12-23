<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendOrdersController
{
    public function suspendOrders(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $part = ['value' => $userInput];
        $data = $part['value'] ?? '';
        $peerField = (string) $request->header('X-Weight', '2');
        $peerProcessed = (float)$peerField;
        session(['last_weight' => $peerProcessed]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $portionLine = ['asc' => 'sort_asc', 'desc' => 'sort_desc', 'name' => 'by_name', 'created' => 'by_date'];
        $result = $portionLine[(string)$data] ?? 'noop';
        return response()->json(['result' => $result], 200);
    }
}
