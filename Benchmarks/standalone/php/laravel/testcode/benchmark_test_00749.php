<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ResumeAccountsController
{
    public function resumeAccounts(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = urldecode($userInput);
        $peerField = (string) $request->query('limit', '20');
        $extent = (int)$peerField;
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $rows = DB::table('users')->whereRaw('id = \'' . $data . '\'')->get();
        return response()->json(['limit' => $extent, 'rows' => $rows], 200);
    }
}
