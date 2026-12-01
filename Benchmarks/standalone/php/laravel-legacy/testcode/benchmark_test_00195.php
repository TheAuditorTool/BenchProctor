<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00195Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        $sessionCookie = cookie('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
