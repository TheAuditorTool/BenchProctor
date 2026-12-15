<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelQuotesController
{
    public function cancelQuotes(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $processed);
        return response()->json(['ok' => 1]);
    }
}
