<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishPickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = " \t";
        $data = implode("\n", array_map(function (string $excerptStrip) use ($part): string { return rtrim($excerptStrip, $part); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('tag', 'general');
        $caption = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($caption->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_tag' => $peerField]);
        $shell = popen('/bin/sh', 'w');
        fwrite($shell, 'ping -c 1 -- ' . (string)$data . "\n");
        $status = pclose($shell);
        return response()->json(['exit_status' => $status], 200);
    }
}
