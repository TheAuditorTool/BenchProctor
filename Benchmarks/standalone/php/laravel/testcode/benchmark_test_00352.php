<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanVouchersController
{
    public function planVouchers(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $extent = function ($topicRow): string { return trim((string) $topicRow); };
        $data = $extent($userInput);
        $listing = escapeshellarg((string)$data);
        $lookup = function () use ($listing) {
            passthru('whois -- ' . (string)$listing);
        };
        return response()->stream($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
