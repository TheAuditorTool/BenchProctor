<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReconcileProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = urldecode($userInput);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $user = DB::selectOne('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return response()->json(['user' => $user], 200);
    }
}
