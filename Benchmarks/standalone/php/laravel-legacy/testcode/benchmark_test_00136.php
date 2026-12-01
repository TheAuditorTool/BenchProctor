<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00136Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $data = ($userInput !== null) ? $userInput : '';
        system('gzip -f /var/app/reports/' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
