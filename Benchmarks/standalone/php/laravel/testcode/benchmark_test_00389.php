<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReserveVisitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = ($userInput !== null) ? $userInput : '';
        $pipes = [];
        $lookup = proc_open(['getent', 'hosts', '--', (string)$data], [1 => ['pipe', 'w']], $pipes);
        $hosts = stream_get_contents($pipes[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
