<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TallyDeliveriesController
{
    public function tallyDeliveries(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $memo = (string)$data;
        if (strlen($memo) > 0 && in_array($memo[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $memo = "'" . $memo;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $memo) . '",data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
