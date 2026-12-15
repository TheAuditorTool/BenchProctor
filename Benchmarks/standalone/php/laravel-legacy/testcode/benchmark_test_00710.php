<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveClinicsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = sprintf('%s', $userInput);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        $whois = popen('whois -- ' . (string)$processed, 'r');
        $record = stream_get_contents($whois);
        pclose($whois);
        return response()->json(['record' => $record], 200);
    }
}
