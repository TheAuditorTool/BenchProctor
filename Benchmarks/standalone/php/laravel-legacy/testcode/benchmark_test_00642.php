<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReschedulePaymentsController
{
    public function reschedulePayments(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = base64_decode($userInput);
        $content = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $content);
        $hosts = stream_get_contents($content[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
