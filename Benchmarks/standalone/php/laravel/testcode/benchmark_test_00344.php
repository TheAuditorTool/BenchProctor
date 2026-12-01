<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00344Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $upload = $request->file((string)$data);
        if ($upload === null) { return response()->json(["error" => "not found"], 404); }
        $value = $upload->getClientOriginalName();
        return response()->json(['ok' => 1]);
    }
}
