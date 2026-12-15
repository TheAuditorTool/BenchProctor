<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $pipes = [];
        proc_open(['echo', (string)$data], [], $pipes);
        return response()->json(['ok' => 1]);
    }
}
