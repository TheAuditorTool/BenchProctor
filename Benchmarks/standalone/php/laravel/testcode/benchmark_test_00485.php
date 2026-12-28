<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PriceJobsController
{
    public function priceJobs(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('folder', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM folders WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_folder' => (int) $peerField]);
        }
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$data]);
        return response()->json(['removed' => $removed], 200);
    }
}
