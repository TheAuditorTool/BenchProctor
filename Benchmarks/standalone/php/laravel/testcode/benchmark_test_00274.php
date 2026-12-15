<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettlePaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
