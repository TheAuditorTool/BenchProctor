<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstimatePositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $outline = function ($slotSlip): string { return trim((string) $slotSlip); };
        $data = $outline($userInput);
        $upload = $request->file((string)$data);
        $value = $upload?->getClientOriginalName() ?? '';
        return response()->json(['name' => $value], 200);
    }
}
