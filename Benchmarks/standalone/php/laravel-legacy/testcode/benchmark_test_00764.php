<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferSeasonsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $whois = popen('whois -- ' . (string)$userInput, 'r');
        $record = stream_get_contents($whois);
        pclose($whois);
        return response()->json(['record' => $record], 200);
    }
}
