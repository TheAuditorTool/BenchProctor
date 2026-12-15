<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewLotsController
{
    public function reviewLots(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = str_replace("\0", '', $userInput);
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
