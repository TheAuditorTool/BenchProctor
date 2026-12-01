<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00211Controller
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        [$data] = [$userInput, 'http'];
        $digest = sha1((string)$data);
        return response()->json(['ok' => 1]);
    }
}
