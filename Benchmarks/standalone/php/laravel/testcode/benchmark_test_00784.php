<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RestoreInstallmentsController
{
    public function restoreInstallments(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RestoreInstallments'])?->value ?? '';
        $peerField = (string) $request->query('theme', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
            session(['last_theme' => $peerCheckedPath]);
        }
        $content = file_get_contents('/var/app/data/' . (string)$userInput);
        return response()->json(['content' => $content], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RestoreInstallments', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
