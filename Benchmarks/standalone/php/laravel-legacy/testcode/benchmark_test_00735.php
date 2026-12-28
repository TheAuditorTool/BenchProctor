<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldSurveysController
{
    public function holdSurveys(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $item = [];
        foreach (explode(',', (string) $userInput) as $fieldBatch) { $item[] = trim($fieldBatch); }
        $data = implode(',', $item);
        $peerField = (string) $request->query('unit', 'metric');
        $clause = escapeshellarg((string)$peerField);
        exec('logger -t unit -- ' . $clause);
        $block = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $block);
        $hosts = stream_get_contents($block[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
