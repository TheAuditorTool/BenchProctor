<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveProgramsController
{
    public function approvePrograms(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $quotedArg = escapeshellarg((string)$data);
        $pipes = [];
        $lookup = proc_open('getent hosts -- ' . (string)$quotedArg, [1 => ['pipe', 'w']], $pipes);
        $hosts = stream_get_contents($pipes[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
