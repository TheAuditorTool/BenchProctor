<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RescheduleProgramsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = urldecode($userInput);
        $peerField = (string) $request->query('limit', '20');
        $excerpt = (int)$peerField;
        $rows = DB::table('users')->whereRaw('id = \'' . $data . '\'')->get();
        return response()->json(['limit' => $excerpt, 'rows' => $rows], 200);
    }
}
