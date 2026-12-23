<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CreateProposalsController
{
    public function createProposals(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = urldecode($userInput);
        $sentence = (float)$data;
        error_log('action=' . (string)$sentence . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
