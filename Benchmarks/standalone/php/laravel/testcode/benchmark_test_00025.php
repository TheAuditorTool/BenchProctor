<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00025Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        [$data] = [$userInput, 'http'];
        $upload = $request->file((string)$data);
        $value = $upload->getClientOriginalName();
        return response()->json(['ok' => 1]);
    }
}
