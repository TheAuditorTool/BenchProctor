<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PricePlansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $data = vsprintf('%1$s', [$userInput]);
        $sample = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($sample->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $data);
        return response()->json(['ok' => 1]);
    }
}
