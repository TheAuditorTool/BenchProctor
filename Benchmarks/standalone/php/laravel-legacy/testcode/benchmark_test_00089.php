<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00089Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = ($userInput !== null) ? $userInput : '';
        \Symfony\Component\Yaml\Yaml::parse((string)$data);
        return response()->json(['ok' => 1]);
    }
}
