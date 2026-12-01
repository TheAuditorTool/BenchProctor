<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BenchmarkTest00271Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        $_valid = Validator::make(['value' => (string)$data], ['value' => ['regex:' . '#^[a-zA-Z0-9_.%]+$#']]);
        if ($_valid->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = (string)$data;
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$processed);
        return response()->json(['ok' => 1]);
    }
}
