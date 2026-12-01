<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00103Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
