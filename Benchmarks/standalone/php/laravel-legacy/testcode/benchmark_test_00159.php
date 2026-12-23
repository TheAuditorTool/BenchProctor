<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UnlockDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = array_values(array_filter([$userInput, null], fn ($quote) => $quote !== null))[0];
        $peerField = (string) $request->header('X-Scale', '1');
        $peerProcessed = (float)$peerField;
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['scale' => $peerProcessed, 'result' => $result], 200);
    }
}
