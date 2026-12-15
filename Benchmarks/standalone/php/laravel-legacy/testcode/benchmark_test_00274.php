<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SummarizeFleetsController
{
    public function summarizeFleets(Request $request)
    {
        $userInput = $request->getContent();
        $ownedRecords = (array) session('owned_records', []);
        $position = trim((string) $userInput);
        if (!ctype_digit($position) || !array_key_exists((int) $position, array_values($ownedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
        $ownedRecord = (string) array_values($ownedRecords)[(int) $position];
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $ownedRecord]);
        return response()->json(['document' => $document], 200);
    }
}
