<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeRentalsController
{
    public function prioritizeRentals(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = substr((string) $userInput, 0, 1048576);
        $hashCtx = hash_init('sha256');
        hash_update($hashCtx, (string)$data);
        $digest = hash_final($hashCtx);
        return response()->json(['digest' => $digest], 200);
    }
}
