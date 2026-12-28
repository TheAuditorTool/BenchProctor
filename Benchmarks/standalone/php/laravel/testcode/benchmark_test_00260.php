<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LockPurchasesController
{
    public function lockPurchases(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Unit', 'metric');
        $row = [];
        proc_close(proc_open(['logger', '-t', 'unit', '--', $peerField], [], $row));
        $textStack = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($textStack->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
