<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeTimesheetsController
{
    public function prioritizeTimesheets(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = (!empty($userInput)) ? $userInput : '';
        logger()->info('action=' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
