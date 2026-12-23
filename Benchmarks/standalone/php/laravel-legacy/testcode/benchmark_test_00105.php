<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $data = vsprintf('%1$s', [$userInput]);
        if (!preg_match('#^[[:print:]]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $data);
        return response()->json(['ok' => 1]);
    }
}
