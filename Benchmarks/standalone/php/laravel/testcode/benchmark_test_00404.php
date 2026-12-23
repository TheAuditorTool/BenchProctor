<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReopenMenusController
{
    public function reopenMenus(Request $request)
    {
        $userInput = $request->input('field', '');
        [$data] = explode("\0", (string) $userInput, 2);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $user = DB::selectOne('SELECT * FROM users ORDER BY ' . $data . ' LIMIT 1');
        return response()->json(['user' => $user], 200);
    }
}
