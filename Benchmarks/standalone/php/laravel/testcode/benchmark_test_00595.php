<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReassignLoansController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = "{$userInput}";
        $peerField = (string) $request->query('album', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_album' => (int) $peerField]);
        }
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$data]);
        return response()->json(['removed' => $removed], 200);
    }
}
