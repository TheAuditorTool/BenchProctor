<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailPurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $draft = explode(',', $userInput);
        $data = implode(' ', $draft);
        $peerField = (string) $request->header('X-Utility', 'ls');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $captionBatch = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $captionBatch);
        $extent = stream_get_contents($captionBatch[1]);
        proc_close($lookup);
        return response()->json(['utility' => $peerField, 'hosts' => $extent], 200);
    }
}
