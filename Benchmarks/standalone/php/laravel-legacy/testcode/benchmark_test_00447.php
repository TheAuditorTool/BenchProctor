<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RescheduleLeasesController
{
    public function rescheduleLeases(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = base64_decode($userInput);
        $blockField = [];
        $lookup = proc_open(['getent', 'hosts', '--', (string)$data], [1 => ['pipe', 'w']], $blockField);
        $hosts = stream_get_contents($blockField[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
