<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceContractsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $quotedArg = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$quotedArg);
        return response()->json(['ok' => 1]);
    }
}
