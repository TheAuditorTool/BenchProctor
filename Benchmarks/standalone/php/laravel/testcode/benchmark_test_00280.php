<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class EstimateLoansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sheet = explode(',', $userInput);
        $data = implode(' ', $sheet);
        $peerField = (string) $request->header('X-Warehouse-Order', 'site');
        $rowEntry = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $card = DB::select('SELECT * FROM warehouses ORDER BY ' . $rowEntry . str_replace($rowEntry, $rowEntry . $rowEntry, (string)$peerField) . $rowEntry);
        session(['last_warehouses' => $card]);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $updated = DB::update('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return response()->json(['updated' => $updated], 200);
    }
}
