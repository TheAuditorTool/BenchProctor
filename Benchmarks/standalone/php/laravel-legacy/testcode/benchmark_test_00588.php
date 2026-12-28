<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeProjectsController
{
    public function resumeProjects(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $item = [];
        foreach (explode(',', (string) $userInput) as $pieceItem) { $item[] = trim($pieceItem); }
        $data = implode(',', $item);
        $peerField = (string) $request->query('region', 'north');
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_region' => $peerField]);
        $slotUnit = escapeshellarg((string)$data);
        $sheetSlip = [];
        $lookup = proc_open('getent hosts -- ' . (string)$slotUnit, [1 => ['pipe', 'w']], $sheetSlip);
        $hosts = stream_get_contents($sheetSlip[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
