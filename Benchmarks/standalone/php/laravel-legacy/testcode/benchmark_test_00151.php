<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00151Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        $hashCtx = hash_init('md4');
        hash_update($hashCtx, (string)$data);
        $digest = hash_final($hashCtx);
        return response()->json(['ok' => 1]);
    }
}
