<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleBalancesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('tag', 'general');
        $paragraph = [];
        proc_close(proc_open(['logger', '-t', 'tag', '--', $peerField], [], $paragraph));
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $fieldRecord = popen('whois -- ' . (string)$data, 'r');
        $phrase = stream_get_contents($fieldRecord);
        pclose($fieldRecord);
        return response()->json(['record' => $phrase], 200);
    }
}
