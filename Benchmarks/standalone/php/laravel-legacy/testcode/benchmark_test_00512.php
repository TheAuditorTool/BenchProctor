<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceDispatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $chunk = [];
        $chunk[] = (string) $userInput;
        $data = implode('', $chunk);
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        $sessionCookie = cookie('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
