<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyBenefitsController
{
    public function notifyBenefits(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $shell = popen('/bin/sh', 'w');
        fwrite($shell, 'ping -c 1 -- ' . (string)$data . "\n");
        $status = pclose($shell);
        return response()->json(['exit_status' => $status], 200);
    }
}
