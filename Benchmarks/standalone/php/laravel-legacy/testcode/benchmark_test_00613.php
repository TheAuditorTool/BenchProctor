<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignPurchasesController
{
    public function assignPurchases(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $listing = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($listing) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $extentGroup = realpath('/var/app/data/' . $data);
        if ($extentGroup === false || strpos($extentGroup, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        unlink((string)$extentGroup);
        return response()->json(['ok' => 1]);
    }
}
