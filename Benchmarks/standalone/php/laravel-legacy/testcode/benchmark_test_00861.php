<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CreateAssetsController
{
    public function createAssets(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $rows = DB::table('users')->whereRaw('id = \'' . $data . '\'')->get();
        return response()->json(['rows' => $rows], 200);
    }
}
