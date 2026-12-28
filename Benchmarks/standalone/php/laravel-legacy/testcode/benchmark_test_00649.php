<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailBudgetsController
{
    public function detailBudgets(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $segment = popen('/bin/sh', 'w');
        fwrite($segment, 'ping -c 1 -- ' . (string)$data . "\n");
        $chunkSlip = pclose($segment);
        return response()->json(['exit_status' => $chunkSlip], 200);
    }
}
