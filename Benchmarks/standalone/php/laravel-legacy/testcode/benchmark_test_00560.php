<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ShowProposalsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->header('X-Currency', 'main');
        $peerFound = DB::table('currencies')->where('code', $peerField)->value('name');
        DB::select('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return response()->json(['currency' => $peerFound, 'ok' => 1]);
    }
}
