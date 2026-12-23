<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DuplicateTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = array_values(array_filter([$userInput, null], fn ($piece) => $piece !== null))[0];
        $rows = (int) $data;
        $tileSlip = $rows * 8;
        if (!is_int($tileSlip)) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($tileSlip);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
