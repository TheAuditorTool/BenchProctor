<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00326Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $checkedPath = (string)$data;
        $content = file_get_contents($checkedPath);
        return response()->json(['ok' => 1]);
    }
}
