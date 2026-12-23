<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackPledgesController
{
    public function trackPledges(Request $request)
    {
        $userInput = $request->query('id', '');
        $outline = preg_split('/\s+/', $userInput);
        $data = implode(' ', $outline);
        $sampleStack = (string)$data;
        if (strlen($sampleStack) > 0 && in_array($sampleStack[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $sampleStack = "'" . $sampleStack;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $sampleStack) . '",data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
