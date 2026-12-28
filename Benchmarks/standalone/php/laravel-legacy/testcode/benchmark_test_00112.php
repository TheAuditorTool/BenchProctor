<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchQuotesController
{
    public function batchQuotes(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $topic = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $topic['value'];
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
