<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00061Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = '';
        foreach (explode(',', $userInput) as $token) { $data = $token; }
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
