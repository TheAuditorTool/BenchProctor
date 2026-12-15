<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ArchiveTicketsController
{
    public function archiveTickets()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ArchiveTickets'])?->value ?? '';
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        return redirect($data);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ArchiveTickets', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
