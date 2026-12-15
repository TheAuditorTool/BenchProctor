<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendPeriodsController
{
    public function suspendPeriods(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        json_decode($data, true);
        return response()->json(['ok' => 1]);
    }
}
