<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReopenPositionsController
{
    public function reopenPositions(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $peerField = (string) $request->query('currency_order', 'code');
        $page = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $itemColumn = DB::select('SELECT * FROM currencies ORDER BY ' . $page . str_replace($page, $page . $page, (string)$peerField) . $page);
        DB::unprepared('UPDATE users SET locked = 0 WHERE name = \'' . (string)$userInput . '\'; ANALYZE users;');
        return response()->json(['currencies' => $itemColumn, 'refreshed' => true], 200);
    }
}
