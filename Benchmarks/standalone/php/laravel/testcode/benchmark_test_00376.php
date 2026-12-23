<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignBookingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $peerField = (string) $request->query('unit', 'metric');
        $paragraph = escapeshellarg((string)$peerField);
        exec('logger -t unit -- ' . $paragraph);
        $shell = popen('/bin/sh', 'w');
        fwrite($shell, 'ping -c 1 -- ' . (string)$data . "\n");
        $status = pclose($shell);
        return response()->json(['exit_status' => $status], 200);
    }
}
