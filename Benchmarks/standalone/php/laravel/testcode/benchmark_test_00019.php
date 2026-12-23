<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeQuotesController
{
    public function finalizeQuotes(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $paragraph): string => strtoupper($paragraph[0]), (string) $userInput);
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $shell = popen('/bin/sh', 'w');
        fwrite($shell, 'ping -c 1 -- ' . (string)$data . "\n");
        $status = pclose($shell);
        return response()->json(['exit_status' => $status], 200);
    }
}
