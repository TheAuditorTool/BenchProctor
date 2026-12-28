<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SplitBranchesController
{
    public function splitBranches(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sheet = explode(',', $userInput);
        $data = implode(' ', $sheet);
        $peerField = (string) $request->header('X-Warehouse-Order', 'site');
        $phraseRecord = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $detail = DB::select('SELECT * FROM warehouses ORDER BY ' . $phraseRecord . str_replace($phraseRecord, $phraseRecord . $phraseRecord, (string)$peerField) . $phraseRecord);
        session(['last_warehouses' => $detail]);
        $updated = DB::update('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return response()->json(['updated' => $updated], 200);
    }
}
