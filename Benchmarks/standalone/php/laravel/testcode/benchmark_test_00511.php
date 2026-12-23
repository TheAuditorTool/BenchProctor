<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class FinalizeVehiclesController
{
    public function finalizeVehicles(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = "{$userInput}";
        $peerField = (string) $request->query('album', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_album' => (int) $peerField]);
        }
        $memo = (array) session('owned_records', []);
        $elementField = trim((string) $data);
        if (!ctype_digit($elementField) || !array_key_exists((int) $elementField, array_values($memo))) { return response()->json(['error' => 'forbidden'], 403); }
        $caption = (string) array_values($memo)[(int) $elementField];
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$caption]);
        return response()->json(['removed' => $removed], 200);
    }
}
