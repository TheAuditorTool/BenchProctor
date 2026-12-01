<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00246Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $upload = $request->file((string)$data);
        $value = $upload->getClientOriginalName();
        return response()->json(['ok' => 1]);
    }
}
