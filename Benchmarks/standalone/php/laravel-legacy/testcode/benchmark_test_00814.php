<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UpdateShipmentsController
{
    public function updateShipments()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:UpdateShipments'])?->value ?? '';
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $ownedRecords = (array) session('owned_records', []);
        $position = trim((string) $data);
        if (!ctype_digit($position) || !array_key_exists((int) $position, array_values($ownedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
        $ownedRecord = (string) array_values($ownedRecords)[(int) $position];
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$ownedRecord]);
        return response()->json(['removed' => $removed], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:UpdateShipments', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
