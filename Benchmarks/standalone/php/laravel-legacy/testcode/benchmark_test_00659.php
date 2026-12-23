<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankEstimatesController
{
    public function rankEstimates(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $peerField = (string) $request->header('X-Unit', 'metric');
        $caption = escapeshellarg((string)$peerField);
        exec('logger -t unit -- ' . $caption);
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $shell = popen('/bin/sh', 'w');
        fwrite($shell, 'ping -c 1 -- ' . (string)$data . "\n");
        $status = pclose($shell);
        return response()->json(['exit_status' => $status], 200);
    }
}
