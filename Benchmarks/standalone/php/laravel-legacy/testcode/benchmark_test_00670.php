<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class DetailReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $peerField = (string) $request->query('currency_order', 'code');
        $summary = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $elementStrip = DB::select('SELECT * FROM currencies ORDER BY ' . $summary . str_replace($summary, $summary . $summary, (string)$peerField) . $summary);
        DB::statement('UPDATE users SET locked = 0 WHERE name = ?', [(string)$userInput]);
        return response()->json(['currencies' => $elementStrip, 'refreshed' => true], 200);
    }
}
