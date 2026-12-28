<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizePrescriptionsController
{
    public function finalizePrescriptions(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $peerField = (string) $request->header('X-Sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_sort' => $peerField]);
        return response(e($data))->header('Content-Type', 'text/html');
    }
}
