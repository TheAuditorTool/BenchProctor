<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $peerField = (string) $request->query('verbose', 'no');
        $quote = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_verbose' => $quote]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$userInput)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $userInput);
        return response()->json(['ok' => 1]);
    }
}
