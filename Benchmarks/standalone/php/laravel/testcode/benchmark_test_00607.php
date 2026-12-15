<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SettleListingsController
{
    public function settleListings(Request $request)
    {
        $userInput = $request->query('id', '');
        $data = "{$userInput}";
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return response()->json(['document' => $document], 200);
    }
}
