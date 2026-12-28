<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumePayoutsController
{
    public function resumePayouts(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $detailPiece = ['value' => $userInput];
        $data = $detailPiece['value'] ?? '';
        $quoteSlip = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        error_log('action=' . (string)$quoteSlip . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
