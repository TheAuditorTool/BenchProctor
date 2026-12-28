<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenVisitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $data = str_replace("\0", '', $userInput);
        $draft = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $draft);
        $cellTile = stream_get_contents($draft[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $cellTile], 200);
    }
}
