<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmFleetsController
{
    public function confirmFleets(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$processed . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
