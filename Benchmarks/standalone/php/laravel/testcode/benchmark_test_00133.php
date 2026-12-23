<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReopenMilestonesController
{
    public function reopenMilestones(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = "{$userInput}";
        $peerField = (string) $request->query('folder', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM folders WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_folder' => (int) $peerField]);
        }
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $documentId = (int)$data;
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return abort(404, 'not found'); }
        return response()->file($documentPath, ['Content-Type' => 'application/pdf']);
    }
}
