<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($text) => $text !== null))[0];
        $peerField = (string) $request->header('X-Region', 'north');
        $fragmentRecord = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.%\\-]+$#D']]);
        if ($fragmentRecord->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $sentence = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        error_log('action=' . (string)$sentence . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['region' => $peerField, 'ok' => 1]);
    }
}
