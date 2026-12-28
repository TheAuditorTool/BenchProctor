<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendPledgesController
{
    public function suspendPledges(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $sentence = [];
        foreach (explode(',', (string) $userInput) as $elementSlip) { $sentence[] = trim($elementSlip); }
        $data = implode(',', $sentence);
        $peerField = (string) $request->query('region', 'north');
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_region' => $peerField]);
        $clause = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $clause);
        $hosts = stream_get_contents($clause[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
