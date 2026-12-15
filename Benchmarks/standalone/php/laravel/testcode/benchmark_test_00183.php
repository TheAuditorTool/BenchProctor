<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinVenuesController
{
    public function pinVenues(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
