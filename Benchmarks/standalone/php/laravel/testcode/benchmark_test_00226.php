<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00226Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $upload = $request->file((string)$data);
        $value = $upload->getClientOriginalName();
        return response()->json(['ok' => 1]);
    }
}
