<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveTimesheetsController
{
    public function approveTimesheets(Request $request)
    {
        $userInput = $request->header('Host', '');
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
