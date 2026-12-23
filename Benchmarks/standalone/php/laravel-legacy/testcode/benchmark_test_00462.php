<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $caption = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($caption) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $rows = (int) $data;
        $fieldRow = $rows * 8;
        if (!is_int($fieldRow)) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($fieldRow);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
