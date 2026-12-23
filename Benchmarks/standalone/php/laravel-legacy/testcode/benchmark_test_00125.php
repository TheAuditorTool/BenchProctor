<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListBudgetsController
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
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
