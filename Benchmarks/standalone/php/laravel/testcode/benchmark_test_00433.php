<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanCreditsController
{
    public function planCredits(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $item = preg_split('/\s+/', $userInput);
        $data = implode(' ', $item);
        $peerField = (string) $request->query('layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        \Illuminate\Support\Facades\Cookie::queue('__Host-session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
