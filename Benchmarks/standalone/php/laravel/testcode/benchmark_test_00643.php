<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CloseLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        [$data] = explode("\0", (string) $userInput, 2);
        $pageNumber = (string) $request->query('page', '1');
        $pageCheck = Validator::make(['page' => $pageNumber], ['page' => ['regex:#^[0-9]{1,4}$#D']]);
        if ($pageCheck->fails()) { return response()->json(['error' => 'invalid page'], 400); }
        $_valid = Validator::make(['value' => (string)$data], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($_valid->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = (string)$data;
        shell_exec('bash -c "grep -r -- ' . $processed . ' /var/app/logs"');
        return response()->json(['page' => (int) $pageNumber, 'ok' => 1]);
    }
}
