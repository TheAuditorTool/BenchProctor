<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferReceiptsController
{
    public function transferReceipts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $excerpt = [];
        foreach (explode(',', (string) $userInput) as $extentLot) { $excerpt[] = trim($extentLot); }
        $data = implode(',', $excerpt);
        $peerField = (string) $request->header('X-Label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_label' => $peerField]);
        $part = (float)$data;
        session(['data' => (string) $part]);
        return response()->json(['ok' => 1]);
    }
}
