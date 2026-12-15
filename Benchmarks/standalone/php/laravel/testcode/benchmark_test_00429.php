<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettlePeriodsController
{
    public function settlePeriods(Request $request)
    {
        $userInput = $request->json('payload', '');
        [$data] = explode("\0", (string) $userInput, 2);
        \App\Models\User::where('id', $data)->get();
        return response()->json(['ok' => 1]);
    }
}
