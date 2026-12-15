<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettlePricesController
{
    public function settlePrices(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $checksum = crc32((string)$data);
        $digest = sprintf('%08x', $checksum);
        return response()->json(['digest' => $digest], 200);
    }
}
