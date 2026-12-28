<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class MergeGrantsController
{
    public function mergeGrants(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $column = [];
        foreach (explode(',', (string) $userInput) as $elementSlip) { $column[] = trim($elementSlip); }
        $data = implode(',', $column);
        $peerField = (string) $request->header('X-Album', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_album' => $peerOwnedRecord]);
        }
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$data]);
        return response()->json(['removed' => $removed], 200);
    }
}
