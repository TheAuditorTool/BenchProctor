<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReassignDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $data = str_replace("\0", '', $userInput);
        $draft = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($draft->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $titleRecord = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $titleRecord);
        $fragmentColumn = stream_get_contents($titleRecord[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $fragmentColumn], 200);
    }
}
