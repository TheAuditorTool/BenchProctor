<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TransferAllocationsController
{
    public function transferAllocations(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Album', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_album' => (int) $peerField]);
        }
        $documentId = (int)$data;
        $record = DB::selectOne('SELECT id FROM documents WHERE id = ? AND owner = ?', [$documentId, (string) session('user', '')]);
        if (!($record !== null)) { return abort(404, 'not found'); }
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return abort(404, 'not found'); }
        return response()->file($documentPath, ['Content-Type' => 'application/pdf']);
    }
}
