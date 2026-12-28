<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RestoreDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = hex2bin($userInput);
        $peerField = (string) $request->query('warehouse', 'main');
        $peerFound = DB::select('SELECT name FROM warehouses WHERE site = ?', [$peerField]);
        $updated = DB::table('users')->where('id', $data)->update(['locked' => 1]);
        return response()->json(['warehouse' => $peerFound, 'updated' => $updated], 200);
    }
}
