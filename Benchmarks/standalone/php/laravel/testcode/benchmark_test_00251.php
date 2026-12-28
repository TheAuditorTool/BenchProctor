<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RateCustomersController
{
    public function rateCustomers(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        return response()->json(['ok' => 1])->cookie('__Secure-session', (string)$data, 0, '/', null, true, true, false, 'Strict');
    }
}
