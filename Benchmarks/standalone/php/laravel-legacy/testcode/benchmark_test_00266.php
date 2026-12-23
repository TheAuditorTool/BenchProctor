<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CloseTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        ['value' => $data] = ['value' => $userInput];
        $column = max(0, min((int)$data, 1048576));
        $rows = (int) $column;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
