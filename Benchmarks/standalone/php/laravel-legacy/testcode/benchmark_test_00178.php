<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RescheduleTenantsController
{
    public function rescheduleTenants(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->header('X-Currency', 'main');
        $peerFound = DB::table('currencies')->where('code', $peerField)->value('name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $data = ['asc' => 'id', 'desc' => 'id', 'created' => 'id'][(string)$data] ?? (string)$data;
        DB::select('SELECT * FROM users ORDER BY ' . $data);
        return response()->json(['currency' => $peerFound, 'ok' => 1]);
    }
}
