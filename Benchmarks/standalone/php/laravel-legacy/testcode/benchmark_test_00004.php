<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizePlansController
{
    public function finalizePlans(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $extent = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $extent->payload;
        $extentItem = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        error_log('action=' . (string)$extentItem . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
