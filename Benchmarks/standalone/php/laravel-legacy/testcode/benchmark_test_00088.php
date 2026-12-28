<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LockBookingsController
{
    public function lockBookings(Request $request)
    {
        $userInput = $request->json('payload', '');
        $peerField = (string) $request->query('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $excerpt = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        DB::unprepared('UPDATE users SET locked = 0 WHERE ' . $excerpt . str_replace($excerpt, $excerpt . $excerpt, (string)$userInput) . $excerpt . ' = 1; ANALYZE users;');
        return response()->json(['view' => $peerField, 'refreshed' => true], 200);
    }
}
