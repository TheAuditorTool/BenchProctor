<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ApproveBalancesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = (!empty($userInput)) ? $userInput : '';
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        DB::select('SELECT * FROM users ORDER BY ' . $data);
        return response()->json(['ok' => 1]);
    }
}
