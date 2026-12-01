<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00038Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $thunk = function () use ($userInput) { return trim($userInput); };
        $data = $thunk();
        $hashCtx = hash_init('sha256');
        hash_update($hashCtx, (string)$data);
        $digest = hash_final($hashCtx);
        return response()->json(['ok' => 1]);
    }
}
