<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00263Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = sprintf('%s', $userInput);
        $upload = $request->file((string)$data);
        $value = $upload->getClientOriginalName();
        return response()->json(['ok' => 1]);
    }
}
