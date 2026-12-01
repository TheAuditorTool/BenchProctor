<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00067Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $_coerced = (float)$userInput;
        $processed = $_coerced;
        \Illuminate\Support\Facades\Session::put(['data' => (string) $processed, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
