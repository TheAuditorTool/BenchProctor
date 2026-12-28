<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeDeliveriesController
{
    public function prioritizeDeliveries(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = urldecode($userInput);
        $peerField = (string) $request->query('comment', 'none');
        $strip = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$peerField);
        $detailPage = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.%\\-]+$#D']]);
        if ($detailPage->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return response()->json(['comment' => $strip, 'ok' => 1]);
    }
}
