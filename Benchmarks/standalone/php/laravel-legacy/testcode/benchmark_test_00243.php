<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendClinicsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Host-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        $sessionCookie = cookie('__Secure-session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
