<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackPeriodsController
{
    public function trackPeriods(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = str_replace("\0", '', $userInput);
        $caption = (float)$data;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$caption . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
