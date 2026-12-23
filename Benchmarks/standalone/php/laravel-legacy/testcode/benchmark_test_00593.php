<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailBatchesController
{
    public function detailBatches(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = "{$userInput}";
        $phrase = (string) getenv('PAYLOAD_MAC_KEY');
        [$textField, $remark] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($phrase === '' || !hash_equals(hash_hmac('sha256', $remark, $phrase), $textField)) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($remark);
        return response()->json(['ok' => 1]);
    }
}
