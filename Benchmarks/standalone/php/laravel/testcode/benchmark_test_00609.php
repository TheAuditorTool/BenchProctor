<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitRentalsController
{
    public function splitRentals(Request $request)
    {
        $userInput = $request->input('field', '');
        $piece = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $piece->payload;
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$data, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return response()->json(['ok' => 1]);
    }
}
