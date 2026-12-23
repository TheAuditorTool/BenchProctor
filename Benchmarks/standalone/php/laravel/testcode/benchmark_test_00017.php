<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowAccountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = str_replace("\0", '', $userInput);
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
