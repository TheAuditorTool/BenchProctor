<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReassignDispatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $notice = [];
        $lookup = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $notice);
        $segmentField = (string) stream_get_contents($notice[1]);
        proc_close($lookup);
        return response()->json(['record' => $segmentField], 200);
    }
}
