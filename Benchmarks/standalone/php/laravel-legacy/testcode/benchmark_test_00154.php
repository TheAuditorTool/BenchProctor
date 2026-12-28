<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergePickupsController
{
    public function mergePickups(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $lookup = function () use ($data) {
            passthru('whois -- ' . (string)$data);
        };
        return response()->stream($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
