<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00131Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $_coerced = (float)$data;
        $processed = $_coerced;
        eval((string)$processed);
        return response()->json(['ok' => 1]);
    }
}
