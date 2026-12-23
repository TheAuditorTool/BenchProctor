<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewReservationsController
{
    public function reviewReservations()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewReservations'])?->value ?? '';
        [$data] = explode("\0", (string) $userInput, 2);
        if (!preg_match('#^(asc|desc|name|created)#', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $dbh = DB::getPdo();
        $stmt = $dbh->prepare('SELECT * FROM users ORDER BY ' . $data);
        $stmt->execute();
        $rows = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        return response()->json(['rows' => $rows], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewReservations', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
