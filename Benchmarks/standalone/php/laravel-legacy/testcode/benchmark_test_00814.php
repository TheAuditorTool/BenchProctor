<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CreateTicketsController
{
    public function createTickets(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CreateTickets'])?->value ?? '';
        $phrase = explode(',', (string) $userInput);
        $memoTile = [];
        while (count($phrase)) { $memoTile[] = trim(array_shift($phrase)); }
        $data = implode(',', $memoTile);
        $peerField = (string) $request->query('album', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_album' => $peerOwnedRecord]);
        }
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$data]);
        return response()->json(['archived' => $archived], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CreateTickets', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
