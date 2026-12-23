<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class EstimateRostersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->header('X-Region', 'main');
        $peerFound = DB::select('SELECT name FROM regions WHERE code = ?', [$peerField]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $rows = DB::table('users')->orderByRaw((string)$data)->get();
        return response()->json(['region' => $peerFound, 'rows' => $rows], 200);
    }
}
