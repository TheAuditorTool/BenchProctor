<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeWorkordersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $slot = [];
        $slot[] = (string) $userInput;
        $data = implode('', $slot);
        $peerField = (string) $request->header('X-Expanded', 'no');
        $columnSheet = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $data);
        return response()->json(['expanded' => $columnSheet, 'ok' => 1]);
    }
}
