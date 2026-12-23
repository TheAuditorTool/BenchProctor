<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeLessonsController
{
    public function summarizeLessons(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $field): string => strtoupper($field[0]), (string) $userInput);
        $quantity = (int) $data;
        $lineTotal = intval($quantity * 1999);
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
