<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RestoreLoansController
{
    public function restoreLoans(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $topic = [];
        $topic[] = (string) $userInput;
        $data = implode('', $topic);
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        $sessionCookie = cookie('session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
