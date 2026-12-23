<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendDiscountsController
{
    public function extendDiscounts(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $peerField = (string) $request->query('tag', 'general');
        $sample = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($sample->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return response()->json(['tag' => $peerField, 'ok' => 1]);
    }
}
