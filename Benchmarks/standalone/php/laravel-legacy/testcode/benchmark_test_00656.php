<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CancelItinerariesController
{
    public function cancelItineraries(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $extent = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $extent->payload;
        $requested = (int) $data;
        $allocated = (int) ($requested + 1);
        return response()->json(['allocated' => $allocated], 200);
    }
}
