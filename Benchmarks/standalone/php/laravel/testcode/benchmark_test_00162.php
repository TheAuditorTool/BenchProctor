<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00162Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = sprintf('%s', $userInput);
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $parsedBool);
        return response()->json(['ok' => 1]);
    }
}
