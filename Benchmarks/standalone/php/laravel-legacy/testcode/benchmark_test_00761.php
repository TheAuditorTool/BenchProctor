<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $passage = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $passage->payload;
        $requested = (int) $data;
        $excerptStrip = (float) $requested + 1;
        if (abs($excerptStrip) >= PHP_INT_MAX) { return response()->json(['error' => 'request too large'], 400); }
        $allocated = (int) $excerptStrip;
        return response()->json(['allocated' => $allocated], 200);
    }
}
