<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UpdateLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = "{$userInput}";
        $peerField = (string) $request->query('album', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_album' => (int) $peerField]);
        }
        $column = (array) session('owned_records', []);
        $snapshotPart = trim((string) $data);
        if (!ctype_digit($snapshotPart) || !array_key_exists((int) $snapshotPart, array_values($column))) { return response()->json(['error' => 'forbidden'], 403); }
        $summaryTile = (string) array_values($column)[(int) $snapshotPart];
        $documentId = (int)$summaryTile;
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return abort(404, 'not found'); }
        return response()->file($documentPath, ['Content-Type' => 'application/pdf']);
    }
}
