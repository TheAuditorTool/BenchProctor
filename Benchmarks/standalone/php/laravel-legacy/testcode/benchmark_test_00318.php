<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CancelFacilitiesController
{
    public function cancelFacilities(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $title = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $title['value'];
        $peerField = (string) $request->query('project', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_project' => $peerOwnedRecord]);
        }
        $passageTile = (array) session('owned_records', []);
        $block = trim((string) $data);
        if (!ctype_digit($block) || !array_key_exists((int) $block, array_values($passageTile))) { return response()->json(['error' => 'forbidden'], 403); }
        $record = (string) array_values($passageTile)[(int) $block];
        $entry = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $record]);
        return response()->json(['document' => $entry], 200);
    }
}
