<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyClaimsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Tag', 'general');
        $remark = [];
        proc_close(proc_open(['logger', '-t', 'tag', '--', $peerField], [], $remark));
        $sectionSheet = popen('/bin/sh', 'w');
        fwrite($sectionSheet, 'ping -c 1 -- ' . (string)$data . "\n");
        $content = pclose($sectionSheet);
        return response()->json(['exit_status' => $content], 200);
    }
}
