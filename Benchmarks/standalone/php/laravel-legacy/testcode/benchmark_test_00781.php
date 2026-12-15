<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        ['value' => $data] = ['value' => $userInput];
        $checkedPath = '/var/app/data/' . basename($data);
        file_put_contents((string)$checkedPath, 'data');
        return response()->json(['ok' => 1]);
    }
}
