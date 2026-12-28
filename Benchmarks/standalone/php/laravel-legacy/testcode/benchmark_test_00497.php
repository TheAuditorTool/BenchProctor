<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockVenuesController
{
    public function lockVenues(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $piecePanel = preg_split('/\s+/', $userInput);
        $data = implode(' ', $piecePanel);
        $peerField = (string) $request->query('ratio', '0.5');
        $blockPart = (float)$peerField;
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Session::flash('last_note', (string) $data);
        return response()->json(['ratio' => $blockPart, 'ok' => 1]);
    }
}
