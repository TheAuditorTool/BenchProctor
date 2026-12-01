<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00183Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        return response('', 302)->header('Location', (string)$data);
    }
}
