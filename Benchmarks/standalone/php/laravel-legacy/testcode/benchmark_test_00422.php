<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettlePrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $allowedBin = (string)$data;
        $lookup = function () use ($allowedBin) {
            passthru('whois -- ' . (string)$allowedBin);
        };
        return response()->stream($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
