<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdateUnitsController
{
    public function updateUnits(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $quantity = (int) $data;
        $lineTotal = $quantity * 1999;
        if (!is_int($lineTotal)) { return response()->json(['error' => 'quantity too large'], 400); }
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
