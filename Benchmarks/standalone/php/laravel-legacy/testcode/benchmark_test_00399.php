<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
