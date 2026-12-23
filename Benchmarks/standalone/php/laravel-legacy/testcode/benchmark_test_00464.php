<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RestoreBranchesController
{
    public function restoreBranches(Request $request)
    {
        $userInput = $request->input('field', '');
        $peerField = (string) $request->header('X-Region', 'main');
        $peerFound = DB::select('SELECT name FROM regions WHERE code = :code', ['code' => $peerField]);
        $user = DB::selectOne('SELECT * FROM users WHERE id = \'' . $userInput . '\'');
        return response()->json(['region' => $peerFound, 'user' => $user], 200);
    }
}
