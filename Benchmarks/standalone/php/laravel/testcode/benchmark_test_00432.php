<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewTimesheetsController
{
    public function reviewTimesheets(Request $request)
    {
        $userInput = $request->header('Accept', '');
        [$data] = explode("\0", (string) $userInput, 2);
        \Illuminate\Support\Facades\Cookie::queue('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
