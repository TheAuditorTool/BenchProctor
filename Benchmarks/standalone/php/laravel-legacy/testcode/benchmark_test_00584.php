<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReassignRewardsController
{
    public function reassignRewards(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $peerField = (string) $request->query('folder', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM folders WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_folder' => (int) $peerField]);
        }
        $record = (array) session('owned_records', []);
        $postingEntry = trim((string) $data);
        if (!ctype_digit($postingEntry) || !array_key_exists((int) $postingEntry, array_values($record))) { return response()->json(['error' => 'forbidden'], 403); }
        $page = (string) array_values($record)[(int) $postingEntry];
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$page]);
        return response()->json(['removed' => $removed], 200);
    }
}
