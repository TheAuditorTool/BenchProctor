<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class HoldTripsController
{
    public function holdTrips(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:HoldTrips'])?->value ?? '';
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Currency-Order', 'code');
        $extent = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $pageStrip = DB::select('SELECT * FROM currencies ORDER BY ' . $extent . str_replace($extent, $extent . $extent, (string)$peerField) . $extent);
        $excerpt = (int)$data;
        DB::select('SELECT * FROM users WHERE id = \'' . $excerpt . '\'');
        return response()->json(['currencies' => $pageStrip, 'ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:HoldTrips', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
