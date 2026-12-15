<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanAccountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        \Illuminate\Support\Facades\Cookie::queue('__Secure-session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
