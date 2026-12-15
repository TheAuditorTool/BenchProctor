<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CreateDevicesController
{
    public function createDevices(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        ['value' => $data] = ['value' => $userInput];
        $ownedRecords = (array) session('owned_records', []);
        $position = trim((string) $data);
        if (!ctype_digit($position) || !array_key_exists((int) $position, array_values($ownedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
        $ownedRecord = (string) array_values($ownedRecords)[(int) $position];
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$ownedRecord]);
        return response()->json(['archived' => $archived], 200);
    }
}
