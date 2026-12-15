<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateBookingsController
{
    public function duplicateBookings(Request $request)
    {
        $userInput = $request->query('id', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = hex2bin($userInput);
        $quotedArg = escapeshellarg((string)$data);
        $whois = popen('whois -- ' . (string)$quotedArg, 'r');
        $record = stream_get_contents($whois);
        pclose($whois);
        return response()->json(['record' => $record], 200);
    }
}
