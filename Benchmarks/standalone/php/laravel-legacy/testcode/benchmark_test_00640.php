<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubmitCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $sample = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($sample->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $data);
        return response()->json(['ok' => 1]);
    }
}
