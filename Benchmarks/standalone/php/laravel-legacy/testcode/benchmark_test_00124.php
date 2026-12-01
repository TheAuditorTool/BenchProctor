<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00124Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = (!empty($userInput)) ? $userInput : '';
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return response()->json(['ok' => 1]);
    }
}
