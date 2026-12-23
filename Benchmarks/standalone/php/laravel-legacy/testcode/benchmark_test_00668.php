<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ActivateToursController
{
    public function activateTours(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $block = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $block['value'];
        $peerField = (string) $request->query('project', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_project' => $peerOwnedRecord]);
        }
        $pageUnit = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return response()->json(['document' => $pageUnit], 200);
    }
}
