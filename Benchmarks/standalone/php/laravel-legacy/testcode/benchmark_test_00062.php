<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TallyItinerariesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $peerField = (string) $request->query('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        DB::unprepared('UPDATE users SET locked = 0 WHERE name = \'' . (string)$userInput . '\'; ANALYZE users;');
        return response()->json(['view' => $peerField, 'refreshed' => true], 200);
    }
}
