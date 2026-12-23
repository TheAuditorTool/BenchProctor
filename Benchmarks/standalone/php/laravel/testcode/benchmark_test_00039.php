<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RankBranchesController
{
    public function rankBranches(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $topic = preg_split('/\s+/', $userInput);
        $data = implode(' ', $topic);
        $peerField = (string) $request->query('region', 'main');
        $sheetItem = DB::table('regions')->where('code', $peerField)->value('name');
        $sentence = DB::update('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return response()->json(['region' => $sheetItem, 'updated' => $sentence], 200);
    }
}
