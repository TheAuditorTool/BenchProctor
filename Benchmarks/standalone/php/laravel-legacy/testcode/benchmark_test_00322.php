<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchEstimatesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $peerField = (string) $request->header('X-Sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $fragment = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$userInput);
        error_log('action=' . (string)$fragment . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['sort' => $peerField, 'ok' => 1]);
    }
}
