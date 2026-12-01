<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00022Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $pending = explode(',', $userInput);
        $data = '';
        while (count($pending)) { $data = array_shift($pending); }
        json_decode($data, true);
        return response()->json(['ok' => 1]);
    }
}
