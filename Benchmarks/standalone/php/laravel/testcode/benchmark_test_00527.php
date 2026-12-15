<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $records = (int) $data;
        $frame = str_repeat("\0", (int) ($records * 16));
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
