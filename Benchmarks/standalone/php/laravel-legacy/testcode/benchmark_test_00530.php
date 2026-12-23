<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferDepositsController
{
    public function transferDeposits(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $row = (string) getenv('PAYLOAD_MAC_KEY');
        [$sampleEntry, $tile] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($row === '' || !hash_equals(hash_hmac('sha256', $tile, $row), $sampleEntry)) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($tile);
        return response()->json(['ok' => 1]);
    }
}
