<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00108Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        system('gzip -f /var/app/reports/' . (string)$userInput);
        return response()->json(['ok' => 1]);
    }
}
