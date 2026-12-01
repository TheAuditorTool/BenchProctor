<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00199Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $upload = $request->file((string)$data);
        if ($upload === null) { return response()->json(["error" => "not found"], 404); }
        $value = $upload->getClientOriginalName();
        return response()->json(['ok' => 1]);
    }
}
