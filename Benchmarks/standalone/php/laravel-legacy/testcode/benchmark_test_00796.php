<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankWorkordersController
{
    public function rankWorkorders(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $part = explode(',', $userInput);
        $data = implode(' ', $part);
        $rowItem = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($rowItem->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return response()->json(['ok' => 1]);
    }
}
