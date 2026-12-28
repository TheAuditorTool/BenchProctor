<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ScheduleProductsController
{
    public function scheduleProducts(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $requested = (int) $data;
        $sampleLeaf = (float) $requested + 1;
        if (abs($sampleLeaf) >= PHP_INT_MAX) { return response()->json(['error' => 'request too large'], 400); }
        $allocated = (int) $sampleLeaf;
        return response()->json(['allocated' => $allocated], 200);
    }
}
