<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockTripsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $requested = (int) $userInput;
        $allocated = $requested + 1;
        if (!is_int($allocated)) { return response()->json(['error' => 'request too large'], 400); }
        return response()->json(['allocated' => $allocated], 200);
    }
}
