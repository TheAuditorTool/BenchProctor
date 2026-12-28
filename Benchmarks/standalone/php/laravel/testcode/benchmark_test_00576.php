<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DuplicateInspectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $block = explode(',', $userInput);
        $data = implode(' ', $block);
        $peerField = (string) $request->query('folder', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_folder' => $peerOwnedRecord]);
        }
        $quotePart = (array) session('owned_records', []);
        $draft = trim((string) $data);
        if (!ctype_digit($draft) || !array_key_exists((int) $draft, array_values($quotePart))) { return response()->json(['error' => 'forbidden'], 403); }
        $listingUnit = (string) array_values($quotePart)[(int) $draft];
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$listingUnit]);
        return response()->json(['removed' => $removed], 200);
    }
}
