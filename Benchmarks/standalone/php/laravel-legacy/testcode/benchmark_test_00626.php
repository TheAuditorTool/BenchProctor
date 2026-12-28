<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Tag', 'general');
        $content = [];
        proc_close(proc_open(['logger', '-t', 'tag', '--', $peerField], [], $content));
        $titleRow = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($titleRow->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $remark = popen('/bin/sh', 'w');
        fwrite($remark, 'ping -c 1 -- ' . (string)$data . "\n");
        $columnBatch = pclose($remark);
        return response()->json(['exit_status' => $columnBatch], 200);
    }
}
