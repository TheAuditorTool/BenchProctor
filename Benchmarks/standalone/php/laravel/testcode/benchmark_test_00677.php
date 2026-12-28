<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateRatingsController
{
    public function rateRatings(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $slot = ['value' => $userInput];
        $data = $slot['value'] ?? '';
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
