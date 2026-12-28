<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SettleDepartmentsController
{
    public function settleDepartments(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = (!empty($userInput)) ? $userInput : '';
        if (!preg_match('#^(asc|desc|name|created)#', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $data = ['asc' => 'id', 'desc' => 'id', 'created' => 'id'][(string)$data] ?? (string)$data;
        DB::unprepared('UPDATE users SET locked = 0 WHERE role = \'' . (string)$data . '\'; ANALYZE users;');
        return response()->json(['refreshed' => true], 200);
    }
}
