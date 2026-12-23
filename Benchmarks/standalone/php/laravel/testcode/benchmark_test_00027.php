<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizePeriodsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        $tile = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $tileSlip = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$tile);
        return response()->json(['status' => $tileSlip->status()], 200);
    }
}
