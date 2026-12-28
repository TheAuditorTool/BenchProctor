<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleLotsController
{
    public function rescheduleLots(Request $request)
    {
        $userInput = $request->input('field', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $peerField = (string) $request->query('weight', '2');
        $peerProcessed = (float)$peerField;
        $headingColumn = (float)$data;
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$headingColumn . ';'], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return response()->json(['weight' => $peerProcessed, 'result' => $result], 200);
    }
}
