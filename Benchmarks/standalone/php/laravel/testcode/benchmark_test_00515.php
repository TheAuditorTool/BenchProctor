<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $peerField = (string) $request->query('tag', 'general');
        $phrase = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($phrase->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return response()->json(['tag' => $peerField, 'ok' => 1]);
    }
}
