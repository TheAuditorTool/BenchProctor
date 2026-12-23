<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ApproveReceiptsController
{
    public function approveReceipts(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $part): string => strtoupper($part[0]), (string) $userInput);
        $peerField = (string) $request->query('warehouse', 'main');
        $draftSheet = DB::select('SELECT name FROM warehouses WHERE site = :site', ['site' => $peerField]);
        DB::unprepared('UPDATE users SET locked = 0 WHERE name = \'' . (string)$data . '\'; ANALYZE users;');
        return response()->json(['warehouse' => $draftSheet, 'refreshed' => true], 200);
    }
}
