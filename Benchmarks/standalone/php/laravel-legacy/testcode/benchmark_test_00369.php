<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitClinicsController
{
    public function splitClinics(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
