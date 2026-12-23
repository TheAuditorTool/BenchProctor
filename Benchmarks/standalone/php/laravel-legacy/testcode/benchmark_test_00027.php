<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $passage = ['value' => $userInput];
        $data = $passage['value'] ?? '';
        $records = (int) $data;
        $frame = str_repeat("\0", (int) ($records * 16));
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
