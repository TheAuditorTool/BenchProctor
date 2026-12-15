<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = (!empty($userInput)) ? $userInput : '';
        $quotedArg = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$quotedArg);
        return response()->json(['ok' => 1]);
    }
}
