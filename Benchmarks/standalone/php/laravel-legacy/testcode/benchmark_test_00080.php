<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TallyWarehousesController
{
    public function tallyWarehouses(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = str_replace("\0", '', $userInput);
        $cellLine = (array) session('owned_records', []);
        $partBlock = trim((string) $data);
        if (!ctype_digit($partBlock) || !array_key_exists((int) $partBlock, array_values($cellLine))) { return response()->json(['error' => 'forbidden'], 403); }
        $titleBatch = (string) array_values($cellLine)[(int) $partBlock];
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$titleBatch]);
        return response()->json(['removed' => $removed], 200);
    }
}
