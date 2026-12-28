<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumePricesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $peerField = (string) $request->header('X-Region', 'north');
        $heading = escapeshellarg((string)$peerField);
        exec('logger -t region -- ' . $heading);
        $blockRow = popen('whois -- ' . (string)$userInput, 'r');
        $listing = stream_get_contents($blockRow);
        pclose($blockRow);
        return response()->json(['record' => $listing], 200);
    }
}
