<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RescheduleBranchesController
{
    public function rescheduleBranches(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query('region', 'main');
        $peerFound = DB::select('SELECT name FROM regions WHERE code = ?', [$peerField]);
        $rows = DB::table('users')->whereRaw('id = \'' . $data . '\'')->get();
        return response()->json(['region' => $peerFound, 'rows' => $rows], 200);
    }
}
