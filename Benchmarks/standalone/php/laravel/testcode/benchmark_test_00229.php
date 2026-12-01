<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00229Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        [$data] = [$userInput, 'http'];
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return response()->json(['ok' => 1]);
    }
}
