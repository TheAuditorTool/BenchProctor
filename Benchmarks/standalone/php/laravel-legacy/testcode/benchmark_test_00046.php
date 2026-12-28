<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferFulfillmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $notice = realpath('/var/app/data/' . $data);
        if ($notice === false || strpos($notice, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        unlink((string)$notice);
        return response()->json(['view' => $peerField, 'ok' => 1]);
    }
}
