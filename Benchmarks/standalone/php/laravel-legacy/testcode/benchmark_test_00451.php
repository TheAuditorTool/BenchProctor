<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenPatientsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $content = [];
        $content[] = (string) $userInput;
        $data = implode('', $content);
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Session::put(['data' => (string) $data, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
