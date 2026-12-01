<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BenchmarkTest00159Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        if (!preg_match('#^(asc|desc|name|created)$#', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        $rows = DB::table('users')->orderByRaw((string)$processed)->get();
        return response()->json(['ok' => 1]);
    }
}
