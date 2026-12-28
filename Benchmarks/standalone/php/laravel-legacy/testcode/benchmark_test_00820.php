<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowTimesheetsController
{
    public function showTimesheets(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $sample = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($sample) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        if (!preg_match('#^[^<>]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
