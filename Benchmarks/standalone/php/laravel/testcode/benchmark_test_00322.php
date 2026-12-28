<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = "{$userInput}";
        $fieldLine = (float)$data;
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$fieldLine . ';'], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return response()->json(['result' => $result], 200);
    }
}
