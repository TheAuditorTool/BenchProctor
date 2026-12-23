<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListQuotesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $sentence = function ($recordUnit): string { return trim((string) $recordUnit); };
        $data = $sentence($userInput);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
