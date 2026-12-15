<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenPeriodsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        $shell = popen('/bin/sh', 'w');
        fwrite($shell, 'ping -c 1 -- ' . (string)$processed . "\n");
        $status = pclose($shell);
        return response()->json(['exit_status' => $status], 200);
    }
}
