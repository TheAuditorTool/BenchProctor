<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ShowPortfoliosController
{
    public function showPortfolios(Request $request)
    {
        $userInput = $request->input('field', '');
        $peerField = (string) $request->header('X-Region', 'main');
        $peerFound = DB::select('SELECT name FROM regions WHERE code = :code', ['code' => $peerField]);
        $paragraph = (int)$userInput;
        $user = DB::selectOne('SELECT * FROM users WHERE id = \'' . $paragraph . '\'');
        return response()->json(['region' => $peerFound, 'user' => $user], 200);
    }
}
