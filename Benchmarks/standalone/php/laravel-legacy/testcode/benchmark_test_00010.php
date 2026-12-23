<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PausePickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $peerField = (string) $request->query('tag', 'general');
        $outline = [];
        proc_close(proc_open(['logger', '-t', 'tag', '--', $peerField], [], $outline));
        $tilePage = [];
        $lookup = proc_open('getent hosts -- ' . (string)$userInput, [1 => ['pipe', 'w']], $tilePage);
        $hosts = stream_get_contents($tilePage[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
