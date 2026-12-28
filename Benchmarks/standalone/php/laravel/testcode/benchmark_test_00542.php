<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmStoresController
{
    public function confirmStores(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $caption = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $caption['value'];
        $peerField = (string) $request->header('X-Theme', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
            session(['last_theme' => $peerCheckedPath]);
        }
        $memoPage = realpath('/var/app/data/' . $data);
        if ($memoPage === false || strpos($memoPage, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $block = rename('/var/app/uploads/incoming.tmp', (string)$memoPage);
        return response()->json(['moved' => $block], 200);
    }
}
