<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewPledgesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query('note', 'none');
        if ($peerField !== '' && in_array($peerField[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $peerField = "'" . $peerField; }
        file_put_contents('/var/app/exports/notes.csv', '"' . str_replace('"', '""', $peerField) . "\"\n", FILE_APPEND);
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
