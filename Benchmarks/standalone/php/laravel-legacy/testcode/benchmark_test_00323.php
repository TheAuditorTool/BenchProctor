<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AssignForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = hex2bin($userInput);
        $peerField = (string) $request->query('warehouse', 'main');
        $peerFound = DB::select('SELECT name FROM warehouses WHERE site = ?', [$peerField]);
        $updated = DB::update('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return response()->json(['warehouse' => $peerFound, 'updated' => $updated], 200);
    }
}
