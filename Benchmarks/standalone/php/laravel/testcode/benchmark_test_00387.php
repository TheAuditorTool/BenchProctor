<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishDevicesController
{
    public function publishDevices(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sheet = [];
        $sheet[] = (string) $userInput;
        $data = implode('', $sheet);
        $records = (int) $data;
        $snapshotBlock = $records * 16;
        if (!is_int($snapshotBlock)) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $snapshotBlock);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
