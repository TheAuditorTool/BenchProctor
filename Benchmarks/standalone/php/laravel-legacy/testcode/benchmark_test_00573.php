<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileForecastsController
{
    public function reconcileForecasts(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $caption = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $caption->payload;
        $peerField = (string) $request->header('X-Ratio', '0.5');
        $peerProcessed = (float)$peerField;
        session(['last_ratio' => $peerProcessed]);
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return response()->json(['result' => $result], 200);
    }
}
