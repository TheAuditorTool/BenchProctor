<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyBudgetsController
{
    public function tallyBudgets(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $heading = function ($contentPart): string { return trim((string) $contentPart); };
        $data = $heading($userInput);
        $sentence = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$sentence . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
