<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00298Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $data = sprintf('%s', $userInput);
        $digest = sha1((string)$data);
        return response()->json(['ok' => 1]);
    }
}
