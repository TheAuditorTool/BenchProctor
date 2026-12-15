<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CancelDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        DB::unprepared('UPDATE users SET locked = 0 WHERE role = \'' . (string)$processed . '\'; ANALYZE users;');
        return response()->json(['refreshed' => true], 200);
    }
}
