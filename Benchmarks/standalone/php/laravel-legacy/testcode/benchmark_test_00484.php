<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ResumeReservationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $detail = explode(',', $userInput);
        $data = implode(' ', $detail);
        $peerField = (string) $request->query('warehouse', 'main');
        $peerFound = DB::table('warehouses')->where('site', $peerField)->value('name');
        session(['last_warehouse' => $peerFound]);
        DB::select('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return response()->json(['ok' => 1]);
    }
}
