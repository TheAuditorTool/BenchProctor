<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveLotsController
{
    public function reserveLots(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $panel = [];
        $panel[] = (string) $userInput;
        $data = implode('', $panel);
        $peerField = (string) $request->query('weight', '2');
        $blockItem = (float)$peerField;
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $data);
        return response()->json(['weight' => $blockItem, 'ok' => 1]);
    }
}
