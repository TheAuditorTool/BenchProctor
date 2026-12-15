<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowAccountsController
{
    public function showAccounts(Request $request)
    {
        $userInput = $request->input('field', '');
        $_coerced = (float)$userInput;
        $processed = $_coerced;
        session(['data' => (string) $processed]);
        return response()->json(['ok' => 1]);
    }
}
