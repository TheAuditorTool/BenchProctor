<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $peerField = (string) $request->query('tag', 'general');
        $card = [];
        proc_close(proc_open(['logger', '-t', 'tag', '--', $peerField], [], $card));
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $userInput)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $postingCard = [];
        $lookup = proc_open('getent hosts -- ' . (string)$userInput, [1 => ['pipe', 'w']], $postingCard);
        $hosts = stream_get_contents($postingCard[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
