<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanMilestonesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $sentence = [];
        foreach (explode(',', (string) $userInput) as $partEntry) { $sentence[] = trim($partEntry); }
        $data = implode(',', $sentence);
        $peerField = (string) $request->query('unit', 'metric');
        $detailSheet = escapeshellarg((string)$peerField);
        exec('logger -t unit -- ' . $detailSheet);
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $noticeLine = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $noticeLine);
        $hosts = stream_get_contents($noticeLine[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
