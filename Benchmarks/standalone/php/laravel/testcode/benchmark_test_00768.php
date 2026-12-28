<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleRefundsController
{
    public function settleRefunds(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = urldecode($userInput);
        $peerField = (string) $request->query('comment', 'none');
        $column = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$peerField);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return response()->json(['comment' => $column, 'ok' => 1]);
    }
}
