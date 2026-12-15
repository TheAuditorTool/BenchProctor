<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewMembershipsController
{
    public function reviewMemberships(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        error_log('action=' . (string)$parsedBool . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
