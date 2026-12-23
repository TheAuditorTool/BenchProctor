<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UnlockTimesheetsController
{
    public function unlockTimesheets(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $clause = [];
        foreach (explode(',', (string) $userInput) as $fieldBatch) { $clause[] = trim($fieldBatch); }
        $data = implode(',', $clause);
        $peerField = (string) $request->header('X-Verbose', 'no');
        $memo = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_verbose' => $memo]);
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
