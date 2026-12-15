<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitQuotesController
{
    public function submitQuotes(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = str_replace("\0", '', $userInput);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
