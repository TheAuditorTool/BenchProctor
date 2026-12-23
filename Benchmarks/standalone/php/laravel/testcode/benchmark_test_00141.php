<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $peerField = (string) $request->query('sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $paragraph = (float)$userInput;
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$paragraph], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return response()->json(['sort' => $peerField, 'result' => $result], 200);
    }
}
