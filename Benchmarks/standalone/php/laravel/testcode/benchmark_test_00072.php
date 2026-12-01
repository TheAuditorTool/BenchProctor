<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00072Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = ($userInput !== null) ? $userInput : '';
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return response()->json(['ok' => 1]);
    }
}
