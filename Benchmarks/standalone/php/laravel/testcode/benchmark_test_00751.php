<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailContactsController
{
    public function detailContacts(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $requested = (int) $data;
        $record = (float) $requested + 1;
        if (abs($record) >= PHP_INT_MAX) { return response()->json(['error' => 'request too large'], 400); }
        $allocated = (int) $record;
        return response()->json(['allocated' => $allocated], 200);
    }
}
