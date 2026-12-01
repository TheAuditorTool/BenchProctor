<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00154Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $upload = $request->file((string)$data);
        if ($upload === null) { return response()->json(["error" => "not found"], 404); }
        $value = $upload->getClientOriginalName();
        return response()->json(['ok' => 1]);
    }
}
