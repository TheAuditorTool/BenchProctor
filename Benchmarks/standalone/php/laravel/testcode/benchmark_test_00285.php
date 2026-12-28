<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $block = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $block['value'];
        $peerField = (string) $request->header('X-Theme', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
            session(['last_theme' => $peerCheckedPath]);
        }
        $phraseRecord = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return response()->json(['moved' => $phraseRecord], 200);
    }
}
