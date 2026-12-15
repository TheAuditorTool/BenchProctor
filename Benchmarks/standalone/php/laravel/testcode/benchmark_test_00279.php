<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchItinerariesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $allowedBin = (string)$data;
        $lookup = function () use ($allowedBin) {
            passthru('whois -- ' . (string)$allowedBin);
        };
        return response()->stream($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
