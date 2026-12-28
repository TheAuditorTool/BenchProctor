<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewListingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $peerField = (string) $request->header('X-Region', 'north');
        $row = escapeshellarg((string)$peerField);
        exec('logger -t region -- ' . $row);
        $fragmentRecord = [];
        $extent = proc_open(['whois', '--', (string)$userInput], [1 => ['pipe', 'w']], $fragmentRecord);
        $textRow = stream_get_contents($fragmentRecord[1]);
        proc_close($extent);
        return response()->json(['record' => $textRow], 200);
    }
}
