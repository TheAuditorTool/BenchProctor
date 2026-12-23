<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SettleLeadsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $sample): string => strtoupper($sample[0]), (string) $userInput);
        $peerField = (string) $request->header('X-Unit', 'metric');
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $cardItem = escapeshellarg((string)$data);
        system('ping -c 1 -- ' . (string)$cardItem);
        return response()->json(['unit' => $peerField, 'ok' => 1]);
    }
}
