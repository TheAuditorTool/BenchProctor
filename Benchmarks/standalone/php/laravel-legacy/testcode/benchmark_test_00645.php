<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveBalancesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->header('X-Ratio', '0.5');
        $peerProcessed = (float)$peerField;
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$data . ';'], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return response()->json(['ratio' => $peerProcessed, 'result' => $result], 200);
    }
}
