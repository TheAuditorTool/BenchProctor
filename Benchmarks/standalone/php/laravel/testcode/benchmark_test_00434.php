<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $row = explode(',', $userInput);
        $data = implode(' ', $row);
        $peerField = (string) $request->header('X-Utility', 'ls');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $pieceEntry = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $pieceEntry);
        $listing = stream_get_contents($pieceEntry[1]);
        proc_close($lookup);
        return response()->json(['utility' => $peerField, 'hosts' => $listing], 200);
    }
}
