<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstimatePromotionsController
{
    public function estimatePromotions(Request $request)
    {
        $userInput = $request->query('id', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query('tool', 'date');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $notice = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $notice);
        $elementExtent = stream_get_contents($notice[1]);
        proc_close($lookup);
        return response()->json(['tool' => $peerField, 'hosts' => $elementExtent], 200);
    }
}
